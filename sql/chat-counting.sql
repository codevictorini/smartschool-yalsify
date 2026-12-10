create table if not exists public.chat_counting_state (
  game_id boolean primary key default true check (game_id),
  current_number bigint not null default 0 check (current_number >= 0),
  last_player_user_id uuid references auth.users(id) on delete set null,
  last_player_nickname text,
  last_action text not null default 'start'
    check (last_action in ('start', 'counted', 'wrong', 'repeat')),
  last_actor_nickname text,
  updated_at timestamptz not null default now()
);

insert into public.chat_counting_state (game_id)
values (true)
on conflict (game_id) do nothing;

alter table public.chat_counting_state enable row level security;
revoke all on public.chat_counting_state from public, anon, authenticated;

create or replace function public.chat_counting_state()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  state jsonb;
begin
  if current_user_id is null then raise exception 'Log in om Counting te spelen.'; end if;
  if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;
  if not exists (select 1 from public.chat_profiles p where p.user_id = current_user_id) then
    raise exception 'Sla eerst je chatnaam op voordat je Counting speelt.';
  end if;

  select to_jsonb(s) into state
  from public.chat_counting_state s
  where s.game_id = true;
  if state is null then raise exception 'De Counting-status ontbreekt op de server.'; end if;
  return state;
end;
$$;

create or replace function public.chat_counting_submit(p_number bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  active_nickname text;
  state public.chat_counting_state%rowtype;
  action_result text;
  player_message_id uuid;
begin
  if current_user_id is null then raise exception 'Log in om Counting te spelen.'; end if;
  if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;
  if p_number is null or p_number < 1 or p_number > 9007199254740991 then
    raise exception 'Vul een geldig positief heel getal in.';
  end if;

  select p.nickname into active_nickname
  from public.chat_profiles p
  where p.user_id = current_user_id;
  if active_nickname is null then
    raise exception 'Sla eerst je chatnaam op voordat je Counting speelt.';
  end if;

  delete from public.chat_mutes m
  where m.user_id = current_user_id and m.expires_at <= now();
  if exists (
    select 1 from public.chat_mutes m
    where m.user_id = current_user_id and m.expires_at > now()
  ) then
    raise exception 'Je account is tijdelijk gedempt en kan niet deelnemen aan Counting.';
  end if;

  insert into public.chat_counting_state (game_id)
  values (true)
  on conflict (game_id) do nothing;
  select s.* into state
  from public.chat_counting_state s
  where s.game_id = true
  for update;

  if state.last_player_user_id = current_user_id then
    action_result := 'repeat';
    update public.chat_counting_state
    set current_number = 0,
        last_player_user_id = null,
        last_player_nickname = null,
        last_action = action_result,
        last_actor_nickname = active_nickname,
        updated_at = now()
    where game_id = true
    returning * into state;
  elsif p_number <> state.current_number + 1 then
    action_result := 'wrong';
    update public.chat_counting_state
    set current_number = 0,
        last_player_user_id = null,
        last_player_nickname = null,
        last_action = action_result,
        last_actor_nickname = active_nickname,
        updated_at = now()
    where game_id = true
    returning * into state;
  else
    action_result := 'counted';
    update public.chat_counting_state
    set current_number = p_number,
        last_player_user_id = current_user_id,
        last_player_nickname = active_nickname,
        last_action = action_result,
        last_actor_nickname = active_nickname,
        updated_at = now()
    where game_id = true
    returning * into state;
  end if;

  insert into public.chat_messages (room, nickname, content, user_id, created_at)
  values ('counting', active_nickname, p_number::text, current_user_id, clock_timestamp())
  returning id into player_message_id;

  if action_result = 'counted' then
    insert into public.chat_message_reactions (message_id, user_id, emoji)
    values (player_message_id, current_user_id, '✅')
    on conflict (message_id, user_id, emoji) do nothing;
  else
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (
      'counting',
      'Counting Bot',
      case action_result
        when 'repeat' then format('🤖 %s ging twee keer na elkaar. De teller is teruggezet naar 0. Begin opnieuw bij 1.', active_nickname)
        else format('🤖 %s zei het verkeerde cijfer. De teller is teruggezet naar 0. Begin opnieuw bij 1.', active_nickname)
      end,
      null,
      clock_timestamp()
    );
  end if;

  return to_jsonb(state) || jsonb_build_object(
    'result', action_result,
    'message_id', player_message_id
  );
end;
$$;

revoke all on function public.chat_counting_state() from public, anon;
revoke all on function public.chat_counting_submit(bigint) from public, anon;
grant execute on function public.chat_counting_state() to authenticated;
grant execute on function public.chat_counting_submit(bigint) to authenticated;

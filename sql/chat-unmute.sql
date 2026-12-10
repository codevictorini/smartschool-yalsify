alter table public.chat_moderation_logs
  drop constraint if exists chat_moderation_logs_action_check;
alter table public.chat_moderation_logs
  add constraint chat_moderation_logs_action_check
  check (action in ('ban', 'unban', 'mute', 'unmute', 'delete', 'edit', 'theme_create'));

create or replace function public.chat_list_mutes()
returns table (user_id uuid, nickname text, expires_at timestamptz)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag gedempte gebruikers niet bekijken.';
  end if;
  return query
    select m.user_id,
           coalesce(p.nickname, (
             select cm.nickname from public.chat_messages cm
             where cm.user_id = m.user_id order by cm.created_at desc limit 1
           ), 'Onbekende gebruiker'),
           m.expires_at
    from public.chat_mutes m
    left join public.chat_profiles p on p.user_id = m.user_id
    where m.expires_at > now()
    order by m.expires_at, lower(coalesce(p.nickname, ''));
end;
$$;

create or replace function public.chat_unmute_user(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_nickname text;
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag gebruikers niet ontdempen.';
  end if;
  if p_user_id is null or p_user_id = auth.uid() then
    raise exception 'Ongeldige chatgebruiker.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  delete from public.chat_mutes where user_id = p_user_id and expires_at > now();
  if found then
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('unmute', auth.uid(), p_user_id, target_nickname);
  else
    raise exception 'Deze gebruiker is niet actief gedempt.';
  end if;
end;
$$;

revoke all on function public.chat_list_mutes() from public, anon;
revoke all on function public.chat_unmute_user(uuid) from public, anon;
grant execute on function public.chat_list_mutes() to authenticated;
grant execute on function public.chat_unmute_user(uuid) to authenticated;

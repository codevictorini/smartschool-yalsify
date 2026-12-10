-- ============================================================
-- Stap 1: Counting verplaatst naar eigen 'counting' ruimte
-- Berichten van chat_counting_submit gaan naar 'counting'
-- in plaats van 'algemeen'.
-- ============================================================

-- Herstel de counting submit functie zodat berichten in 'counting' terechtkomen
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

  -- Berichten gaan nu naar 'counting' in plaats van 'algemeen'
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

-- ============================================================
-- Stap 2: chat_list_messages uitbreiden met 'counting' room
-- Iedereen die ingelogd is en niet gebanned, kan de counting
-- ruimte lezen. Moderators hebben ook toegang.
-- ============================================================

drop function if exists public.chat_list_messages(text);
create function public.chat_list_messages(p_room text)
returns table (
  id uuid,
  room text,
  nickname text,
  content text,
  created_at timestamptz,
  user_id uuid,
  is_admin boolean,
  is_moderator boolean,
  is_owner boolean,
  is_badge_hidden boolean,
  badge_label text,
  badge_color text,
  avatar_path text,
  is_verified_badge boolean,
  reply_to_message_id uuid,
  reply_to_nickname text,
  reply_to_content text,
  reactions jsonb,
  pinned_at timestamptz,
  pinned_by uuid,
  edited_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Log in om de chat te gebruiken.';
  end if;
  if public.chat_is_banned() then
    raise exception 'Dit account is geblokkeerd voor de chat.';
  end if;
  if p_room = 'algemeen' then
    null; -- iedereen mag
  elsif p_room = 'counting' then
    null; -- iedereen mag de counting ruimte lezen
  elsif p_room = 'mod' and public.chat_is_moderator() then
    null; -- alleen moderators+
  elsif public.chat_is_moderator() or exists (
    select 1 from public.chat_role_room_members rm
    where rm.user_id = auth.uid() and rm.room_id::text = p_room
  ) then
    null; -- custom role-kamers
  else
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;

  return query
    select m.id,
           m.room,
           coalesce(profile.nickname, m.nickname),
           m.content,
           m.created_at,
           m.user_id,
           not coalesce(bp.hide_badge, false) and badge.role_key = 'admin',
           not coalesce(bp.hide_badge, false) and badge.role_key = 'moderator',
           not coalesce(bp.hide_badge, false) and badge.role_key = 'owner',
           coalesce(bp.hide_badge, false),
           badge.label,
           badge.color,
           profile.avatar_path,
           not coalesce(bp.hide_badge, false)
             and coalesce(bp.use_verified_badge, false)
             and exists (
               select 1 from public.chat_owners o where o.user_id = m.user_id
             ),
           reply.id,
           coalesce(reply_profile.nickname, reply.nickname),
           reply.content,
           coalesce((
             select jsonb_agg(
               jsonb_build_object(
                 'emoji', grouped.emoji,
                 'count', grouped.reaction_count,
                 'reacted_by_me', grouped.reacted_by_me
               ) order by grouped.emoji
             )
             from (
               select r.emoji,
                      count(*)::integer as reaction_count,
                      bool_or(r.user_id = auth.uid()) as reacted_by_me
               from public.chat_message_reactions r
               where r.message_id = m.id
               group by r.emoji
             ) grouped
           ), '[]'::jsonb),
           m.pinned_at,
           m.pinned_by,
           m.edited_at
    from public.chat_messages m
    left join public.chat_messages reply
      on reply.id = m.reply_to_message_id and reply.room = m.room
    left join public.chat_profiles reply_profile on reply_profile.user_id = reply.user_id
    left join public.chat_profiles profile on profile.user_id = m.user_id
    left join public.chat_badge_preferences bp on bp.user_id = m.user_id
    left join lateral (
      select chosen.role_key, chosen.label, chosen.color
      from (
        select
          'custom'::text as role_key,
          r.badge_label as label,
          r.badge_color as color,
          case when bp.badge_role = r.role_id::text then 0 else 1 end as priority,
          lower(r.name) as sort_key
        from public.chat_user_custom_roles ur
        join public.chat_custom_roles r on r.role_id = ur.role_id
        where ur.user_id = m.user_id
          and not coalesce(bp.use_verified_badge, false)
          and (
            bp.badge_role = r.role_id::text
            or (bp.badge_role is null and (
              not public.chat_is_owner()
              or not exists (select 1 from public.chat_owners o where o.user_id = m.user_id)
                and not exists (select 1 from public.chat_admins a where a.user_id = m.user_id)
                and not exists (select 1 from public.chat_moderators mod where mod.user_id = m.user_id)
            ))
          )
        union all
        select 'owner', 'OWNER', '#9a651c', 1, 'owner'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_owners o where o.user_id = m.user_id)
          and (bp.badge_role = 'owner' or bp.badge_role is null)
        union all
        select 'admin', 'ADMIN', '#344256', 2, 'admin'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_admins a where a.user_id = m.user_id)
          and (bp.badge_role = 'admin' or bp.badge_role is null)
        union all
        select 'moderator', 'MOD', '#267454', 3, 'moderator'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_moderators mod where mod.user_id = m.user_id)
          and (bp.badge_role = 'moderator' or (bp.badge_role is null and not exists (
            select 1 from public.chat_owners o where o.user_id = m.user_id
          ) and not exists (
            select 1 from public.chat_admins a where a.user_id = m.user_id
          )))
        order by 4, 5
        limit 1
      ) chosen
    ) badge on true
    where m.room = p_room
    order by m.created_at desc
    limit 100;
end;
$$;

revoke all on function public.chat_list_messages(text) from public, anon;
grant execute on function public.chat_list_messages(text) to authenticated;

-- RLS policy: counting room leesbaar voor alle ingelogde niet-gebande gebruikers
drop policy if exists "Authenticated users can read counting messages" on public.chat_messages;
create policy "Authenticated users can read counting messages"
  on public.chat_messages for select to authenticated
  using (
    auth.uid() is not null
    and not public.chat_is_banned()
    and room = 'counting'
  );

-- Berichten vanuit het Counting-venster worden door chat_send_message gevalideerd
-- en in de counting-ruimte opgeslagen.
create or replace function public.chat_send_message(p_room text, p_nickname text, p_content text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  new_message_id uuid;
  blocked_word text;
  normalized_content text;
  normalized_word text;
  word_pattern text;
  word_position integer;
begin
  if current_user_id is null then
    raise exception 'Log in om te chatten.';
  end if;
  if p_room in ('algemeen', 'counting') then
    null;
  elsif p_room = 'mod' and public.chat_is_moderator() then
    null;
  else
    -- custom role rooms via UUID
    if not (public.chat_is_moderator() or exists (
      select 1 from public.chat_role_room_members rm
      where rm.user_id = current_user_id and rm.room_id::text = p_room
    )) then
      raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
    end if;
  end if;
  if p_nickname is null or char_length(btrim(p_nickname)) not between 1 and 24 then
    raise exception 'Je naam moet 1 tot 24 tekens lang zijn.';
  end if;
  if p_content is null or char_length(btrim(p_content)) not between 1 and 1000 then
    raise exception 'Een bericht moet 1 tot 1000 tekens lang zijn.';
  end if;
  if btrim(p_content) ~* '(^|[^[:alnum:]_@.-])((https?://|www[.])[^[:space:]]+|[[:alnum:]][[:alnum:].-]*[.][[:alpha:]]{2,}([/:?#][^[:space:]]*)?|[0-9]{1,3}([.][0-9]{1,3}){3}(:[0-9]{1,5})?(/[^[:space:]]*)?)' then
    raise exception 'Links delen is niet toegestaan in de chat.';
  end if;
  if exists (select 1 from public.chat_bans b where b.user_id = current_user_id) then
    raise exception 'Je account is geblokkeerd voor de chat.';
  end if;
  delete from public.chat_mutes m
  where m.user_id = current_user_id and m.expires_at <= now();
  if exists (select 1 from public.chat_mutes m where m.user_id = current_user_id) then
    raise exception 'Je account is tijdelijk gedempt in de chat.';
  end if;
  normalized_content := regexp_replace(
    translate(lower(p_content), '013457@$!|', 'oieastasii'),
    '(.)\1+', '\1', 'g'
  );
  for blocked_word in
    select w.word from public.chat_blocked_words w order by char_length(w.word) desc
  loop
    normalized_word := regexp_replace(
      translate(lower(blocked_word), '013457@$!|', 'oieastasii'),
      '(.)\1+', '\1', 'g'
    );
    word_pattern := '';
    for word_position in 1..char_length(normalized_word) loop
      if word_position > 1 then word_pattern := word_pattern || '[^[:alnum:]]*'; end if;
      word_pattern := word_pattern || substr(normalized_word, word_position, 1);
    end loop;
    if normalized_content ~* ('(^|[^[:alnum:]_])' || word_pattern || '([^[:alnum:]_]|$)') then exit; end if;
    blocked_word := null;
  end loop;
  if blocked_word is not null then
    insert into public.chat_blocked_word_attempts (user_id, nickname, room, matched_word)
    values (current_user_id, btrim(p_nickname), p_room, blocked_word);
    return null;
  end if;
  if lower(btrim(p_nickname)) = 'victorini' and not public.chat_is_admin() then
    raise exception 'Deze naam is gereserveerd voor de eigenaar.';
  end if;
  begin
    insert into public.chat_profiles (user_id, nickname, updated_at)
    values (current_user_id, btrim(p_nickname), now())
    on conflict (user_id) do update
      set nickname = excluded.nickname, updated_at = excluded.updated_at;
  exception when unique_violation then
    raise exception 'Deze naam is al in gebruik.';
  end;
  insert into public.chat_messages (room, nickname, content, user_id)
  values (btrim(p_room), btrim(p_nickname), btrim(p_content), current_user_id)
  returning id into new_message_id;
  return new_message_id;
end;
$$;

revoke all on function public.chat_send_message(text,text,text) from public, anon;
grant execute on function public.chat_send_message(text,text,text) to authenticated;

revoke all on function public.chat_counting_submit(bigint) from public, anon;
grant execute on function public.chat_counting_submit(bigint) to authenticated;

notify pgrst, 'reload schema';

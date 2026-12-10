-- Geblokkeerde berichten worden alleen aan moderators getoond, met [allow message].
-- Een moderator kan het bericht goedkeuren; dan verschijnt het in de chat.
-- Dit script is aanvullend: het verandert chat_send_message niet.

alter table public.chat_blocked_word_attempts
  add column if not exists content text,
  add column if not exists reply_to_message_id uuid,
  add column if not exists allowed_at timestamptz,
  add column if not exists allowed_by uuid references auth.users(id) on delete set null;

-- De afzender bewaart de tekst bij zijn eigen laatste geblokkeerde poging.
create or replace function public.chat_save_blocked_message(
  p_room text,
  p_content text,
  p_reply_to_message_id uuid default null
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_id bigint;
begin
  if auth.uid() is null then return false; end if;
  if p_content is null or char_length(btrim(p_content)) not between 1 and 1000 then return false; end if;
  select a.id into target_id
  from public.chat_blocked_word_attempts a
  where a.user_id = auth.uid()
    and a.attempt_type = 'message'
    and a.room = p_room
    and a.content is null
    and a.created_at > now() - interval '30 seconds'
  order by a.created_at desc
  limit 1;
  if target_id is null then return false; end if;
  update public.chat_blocked_word_attempts
  set content = btrim(p_content),
      reply_to_message_id = p_reply_to_message_id
  where id = target_id;
  return true;
end;
$$;

-- Alleen moderators zien de geblokkeerde berichten van een ruimte.
create or replace function public.chat_list_pending_blocked_messages(p_room text)
returns table (
  id bigint,
  room text,
  nickname text,
  content text,
  matched_word text,
  user_id uuid,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag geblokkeerde berichten niet bekijken.';
  end if;
  return query
    select a.id, a.room, a.nickname, a.content, a.matched_word, a.user_id, a.created_at
    from public.chat_blocked_word_attempts a
    where a.room = p_room
      and a.attempt_type = 'message'
      and a.content is not null
      and a.allowed_at is null
      and a.created_at > now() - interval '3 days'
    order by a.created_at desc
    limit 30;
end;
$$;

-- Moderator keurt een geblokkeerd bericht goed: het wordt in de chat geplaatst.
create or replace function public.chat_allow_blocked_message(p_attempt_id bigint)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  attempt public.chat_blocked_word_attempts%rowtype;
  new_message_id uuid;
  reply_id uuid;
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag geblokkeerde berichten niet goedkeuren.';
  end if;
  select * into attempt
  from public.chat_blocked_word_attempts a
  where a.id = p_attempt_id and a.attempt_type = 'message'
  for update;
  if not found or attempt.content is null then
    raise exception 'Dit geblokkeerde bericht bestaat niet meer.';
  end if;
  if attempt.allowed_at is not null then
    raise exception 'Dit bericht is al goedgekeurd.';
  end if;
  if attempt.user_id is null then
    raise exception 'De afzender bestaat niet meer.';
  end if;
  reply_id := attempt.reply_to_message_id;
  if reply_id is not null and not exists (
    select 1 from public.chat_messages m where m.id = reply_id and m.room = attempt.room
  ) then
    reply_id := null;
  end if;
  insert into public.chat_messages (room, nickname, content, user_id, reply_to_message_id)
  values (attempt.room, attempt.nickname, attempt.content, attempt.user_id, reply_id)
  returning id into new_message_id;
  update public.chat_blocked_word_attempts
  set allowed_at = now(), allowed_by = auth.uid()
  where id = p_attempt_id;
  return new_message_id;
end;
$$;

revoke all on function public.chat_save_blocked_message(text, text, uuid) from public, anon;
revoke all on function public.chat_list_pending_blocked_messages(text) from public, anon;
revoke all on function public.chat_allow_blocked_message(bigint) from public, anon;
grant execute on function public.chat_save_blocked_message(text, text, uuid) to authenticated;
grant execute on function public.chat_list_pending_blocked_messages(text) to authenticated;
grant execute on function public.chat_allow_blocked_message(bigint) to authenticated;

notify pgrst, 'reload schema';

-- ===== Sterker woordenfilter: verhulde woorden =====
-- Vangt o.a. leetspeak (k4nk3r, k@nker), accenten, Cyrillische/Griekse look-alikes,
-- onzichtbare tekens, herhaalde letters, letters met leestekens of spaties ertussen
-- (k.a.n.k.e.r) en woorden binnen een samenstelling (kankerzooi, voor woorden van 5+ letters).
create or replace function public.chat_normalize_filter_text(p_text text)
returns text
language sql
immutable
set search_path = ''
as $$
  select regexp_replace(
    translate(
      lower(regexp_replace(coalesce(p_text, ''), '[\u200B-\u200F\u2028-\u202F\u2060-\u2064\uFEFF\u00AD\u0300-\u036F]', '', 'g')),
      'àáâãäåāçèéêëēìíîïīñòóôõöøōùúûüūýÿß0134578@$!|€+¡аеорсухіјѕёкмнтвαοενρτικυ',
      'aaaaaaaceeeeeiiiiinooooooouuuuuyysoieastbasiietiaeopcyxijsekmhtbaoevptiku'
    ),
    '(.)\1+', '\1', 'g'
  );
$$;

create or replace function public.chat_find_disguised_blocked_word(p_content text)
returns text
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  normalized_content text := public.chat_normalize_filter_text(p_content);
  blocked_word text;
  normalized_word text;
  word_pattern text;
  word_position integer;
  one_char text;
begin
  if normalized_content = '' then return null; end if;
  for blocked_word in
    select w.word
    from public.chat_blocked_words w
    where not exists (select 1 from public.chat_unblocked_words u where u.word = w.word)
    order by char_length(w.word) desc
  loop
    normalized_word := public.chat_normalize_filter_text(blocked_word);
    if normalized_word = '' then continue; end if;
    word_pattern := '';
    for word_position in 1..char_length(normalized_word) loop
      one_char := substr(normalized_word, word_position, 1);
      if one_char ~ '[^[:alnum:]]' then one_char := '\' || one_char; end if;
      if word_position > 1 then word_pattern := word_pattern || '[^[:alnum:]]*'; end if;
      word_pattern := word_pattern || one_char;
    end loop;
    -- 1) los woord, ook met leestekens of spaties tussen de letters
    if normalized_content ~* ('(^|[^[:alnum:]_])' || word_pattern || '([^[:alnum:]_]|$)') then
      return blocked_word;
    end if;
    -- 2) woorden van 5+ letters ook binnen een langer woord of samenstelling
    if char_length(regexp_replace(normalized_word, '[^[:alnum:]]', '', 'g')) >= 5 and exists (
      select 1
      from regexp_split_to_table(normalized_content, '\s+') as token
      where regexp_replace(regexp_replace(token, '[^[:alnum:]]', '', 'g'), '(.)\1+', '\1', 'g')
            like '%' || regexp_replace(normalized_word, '[^[:alnum:]]', '', 'g') || '%'
    ) then
      return blocked_word;
    end if;
  end loop;
  return null;
end;
$$;

-- De extensie roept dit aan voordat een bericht wordt verzonden of bewerkt.
-- p_record = true: een geblokkeerd bericht gaat als [allow message] naar de moderators.
create or replace function public.chat_precheck_message(
  p_room text,
  p_nickname text,
  p_content text,
  p_reply_to_message_id uuid default null,
  p_record boolean default true
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  matched text;
  active_nickname text;
begin
  if current_user_id is null then raise exception 'Log in om te chatten.'; end if;
  if p_content is null or char_length(btrim(p_content)) not between 1 and 1000 then return null; end if;
  matched := public.chat_find_disguised_blocked_word(p_content);
  if matched is null then return null; end if;
  if p_record then
    if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;
    if p_room is null or not public.chat_can_access_room(p_room) then
      raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
    end if;
    select p.nickname into active_nickname from public.chat_profiles p where p.user_id = current_user_id;
    active_nickname := coalesce(active_nickname, nullif(btrim(p_nickname), ''));
    if active_nickname is not null then
      insert into public.chat_blocked_word_attempts (
        user_id, nickname, room, matched_word, attempt_type, content, reply_to_message_id
      )
      values (
        current_user_id, active_nickname, p_room, matched, 'message', btrim(p_content), p_reply_to_message_id
      );
    end if;
  end if;
  return matched;
end;
$$;

revoke all on function public.chat_normalize_filter_text(text) from public, anon;
revoke all on function public.chat_find_disguised_blocked_word(text) from public, anon, authenticated;
revoke all on function public.chat_precheck_message(text, text, text, uuid, boolean) from public, anon;
grant execute on function public.chat_normalize_filter_text(text) to authenticated;
grant execute on function public.chat_precheck_message(text, text, text, uuid, boolean) to authenticated;

notify pgrst, 'reload schema';

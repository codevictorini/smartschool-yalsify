-- ============================================================
-- Bot-commando's voor owners en staff
-- Ondersteunde commando's:
--   /mute <nickname> <minuten> [reden]
--   /unmute <nickname>
--   /ban <nickname> [reden]
--   /unban <nickname>
--   /warn <nickname> <bericht>
--   /kick <nickname>         (verwijdert de laatste 5 berichten van gebruiker)
--   /slow <seconden>         (sla slowmode op in chat_room_settings)
--   /slowoff                 (zet slowmode uit)
--   /clear <aantal>          (verwijdert de laatste N berichten uit de ruimte, max 50)
--   ! kan ook als alternatief prefix worden gebruikt.
-- ============================================================

-- Tabel om slowmode per ruimte op te slaan
create table if not exists public.chat_room_settings (
  room text primary key check (char_length(room) between 1 and 40),
  slow_mode_seconds integer not null default 0 check (slow_mode_seconds >= 0),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

alter table public.chat_room_settings enable row level security;
revoke all on public.chat_room_settings from public, anon, authenticated;

-- Iedereen kan de slowmode-instelling lezen (voor de client-side check)
drop policy if exists "Authenticated users can read room settings" on public.chat_room_settings;
create policy "Authenticated users can read room settings"
  on public.chat_room_settings for select to authenticated
  using (auth.uid() is not null);
grant select on public.chat_room_settings to authenticated;

-- Functie om slowmode van een ruimte op te halen
create or replace function public.chat_get_room_settings(p_room text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Log in om de chat te gebruiken.'; end if;
  return (
    select jsonb_build_object(
      'room', coalesce(s.room, p_room),
      'slow_mode_seconds', coalesce(s.slow_mode_seconds, 0)
    )
    from (select 1) dummy
    left join public.chat_room_settings s on s.room = p_room
  );
end;
$$;

revoke all on function public.chat_get_room_settings(text) from public, anon;
grant execute on function public.chat_get_room_settings(text) to authenticated;

-- ============================================================
-- Hoofd-functie: chat_bot_command
-- Verwerkt een botcommando dat door een owner of stafflid wordt
-- ingevoerd. Geeft een jsonb terug met het resultaat.
-- ============================================================
create or replace function public.chat_bot_command(
  p_room    text,
  p_command text,   -- bijv. 'mute', 'ban', 'warn' (zonder !)
  p_args    text    -- de rest van de berichttekst achter het commando
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id       uuid := auth.uid();
  caller_nickname text;
  target_nickname text;
  target_id       uuid;
  arg_parts       text[];
  minutes_val     integer;
  reason_val      text;
  seconds_val     integer;
  clear_count     integer;
  bot_message     text;
  deleted_count   integer;
  log_action      text;
begin
  -- Authenticatie
  if caller_id is null then raise exception 'Log in om commando''s te gebruiken.'; end if;
  if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;

  -- Rechten: alleen owners, admins en moderators
  if not public.chat_is_moderator() then
    raise exception 'Alleen owners en staffleden kunnen commando''s gebruiken.';
  end if;

  -- Ruimte valideren
  if p_room not in ('algemeen', 'mod', 'counting') and
     not (p_room ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$') then
    raise exception 'Ongeldige chatruimte voor commando.';
  end if;

  -- Naam van de uitvoerder ophalen
  select nickname into caller_nickname
  from public.chat_profiles where user_id = caller_id;
  if caller_nickname is null then
    raise exception 'Sla eerst je chatnaam op voordat je commando''s gebruikt.';
  end if;

  -- Args splitsen (max 3 delen: nickname, tweede arg, rest als reden)
  arg_parts := regexp_split_to_array(btrim(coalesce(p_args, '')), '\s+');

  -- ── /slow <seconden> ─────────────────────────────────────
  if p_command = 'slow' then
    if array_length(arg_parts, 1) < 1 or arg_parts[1] !~ '^\d+$' then
      raise exception 'Gebruik: /slow <seconden> (bijv. /slow 10)';
    end if;
    seconds_val := arg_parts[1]::integer;
    if seconds_val < 1 or seconds_val > 3600 then
      raise exception 'Slowmode moet tussen 1 en 3600 seconden zijn.';
    end if;
    insert into public.chat_room_settings (room, slow_mode_seconds, updated_at, updated_by)
    values (p_room, seconds_val, now(), caller_id)
    on conflict (room) do update
      set slow_mode_seconds = excluded.slow_mode_seconds,
          updated_at = now(), updated_by = excluded.updated_by;
    bot_message := format('🐢 Slowmode ingeschakeld: gebruikers moeten %s seconden wachten tussen berichten.', seconds_val);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'slow', 'seconds', seconds_val, 'message', bot_message);
  end if;

  -- ── /slowoff ─────────────────────────────────────────────
  if p_command = 'slowoff' then
    insert into public.chat_room_settings (room, slow_mode_seconds, updated_at, updated_by)
    values (p_room, 0, now(), caller_id)
    on conflict (room) do update
      set slow_mode_seconds = 0, updated_at = now(), updated_by = excluded.updated_by;
    bot_message := '🐇 Slowmode uitgeschakeld.';
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'slowoff', 'message', bot_message);
  end if;

  -- ── /clear <aantal> ──────────────────────────────────────
  if p_command = 'clear' then
    if array_length(arg_parts, 1) < 1 or arg_parts[1] !~ '^\d+$' then
      raise exception 'Gebruik: /clear <aantal> (bijv. /clear 10, max 50)';
    end if;
    clear_count := least(arg_parts[1]::integer, 50);
    if clear_count < 1 then raise exception 'Vul een getal van 1 tot 50 in.'; end if;
    with to_delete as (
      select id from public.chat_messages
      where room = p_room
        and user_id is not null   -- verwijder geen bot-berichten
      order by created_at desc
      limit clear_count
    )
    delete from public.chat_messages where id in (select id from to_delete);
    get diagnostics deleted_count = row_count;
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, message_content)
    values ('delete', caller_id, null, caller_nickname,
            format('Bulk clear: %s berichten verwijderd uit %s', deleted_count, p_room));
    bot_message := format('🧹 %s heeft %s berichten verwijderd.', caller_nickname, deleted_count);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'clear', 'deleted', deleted_count, 'message', bot_message);
  end if;

  -- ── Commando's met nickname als eerste argument ───────────
  if array_length(arg_parts, 1) < 1 or btrim(arg_parts[1]) = '' then
    raise exception 'Vul een gebruikersnaam in. Gebruik: !% <nickname> ...', p_command;
  end if;
  target_nickname := btrim(arg_parts[1]);

  -- Doelgebruiker opzoeken
  select user_id into target_id
  from public.chat_profiles
  where lower(nickname) = lower(target_nickname);
  if target_id is null then
    raise exception 'Gebruiker "%" niet gevonden. Controleer de schrijfwijze.', target_nickname;
  end if;

  -- Niemand kan zichzelf modereren
  if target_id = caller_id then
    raise exception 'Je kunt geen commando''s op jezelf uitvoeren.';
  end if;

  -- Alleen owners kunnen admins modereren
  if public.chat_is_admin() and not public.chat_is_owner()
     and (exists (select 1 from public.chat_admins where user_id = target_id)
          or exists (select 1 from public.chat_owners where user_id = target_id)) then
    raise exception 'Je kunt geen commando''s uitvoeren op een beheerder of eigenaar.';
  end if;

  -- ── /mute <nickname> <minuten> [reden] ───────────────────
  if p_command = 'mute' then
    if array_length(arg_parts, 1) < 2 or arg_parts[2] !~ '^\d+$' then
      raise exception 'Gebruik: /mute <nickname> <minuten> [reden]';
    end if;
    minutes_val := arg_parts[2]::integer;
    if minutes_val < 1 or minutes_val > 10080 then
      raise exception 'Dempingsduur moet 1 minuut tot 7 dagen (10080 min) zijn.';
    end if;
    reason_val := btrim(coalesce(
      nullif(array_to_string(arg_parts[3:array_length(arg_parts,1)], ' '), ''),
      'Gedempt via /mute'
    ));
    insert into public.chat_mutes (user_id, muted_by, expires_at, created_at)
    values (target_id, caller_id, now() + (minutes_val || ' minutes')::interval, now())
    on conflict (user_id) do update
      set muted_by = excluded.muted_by,
          expires_at = excluded.expires_at,
          created_at = now();
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, message_content)
    values ('mute', caller_id, target_id, target_nickname, reason_val);
    bot_message := format('🔇 %s heeft %s gedempt voor %s minuten. Reden: %s',
      caller_nickname, target_nickname, minutes_val, reason_val);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'mute', 'target', target_nickname,
      'minutes', minutes_val, 'message', bot_message);
  end if;

  -- ── /unmute <nickname> ────────────────────────────────────
  if p_command = 'unmute' then
    delete from public.chat_mutes where user_id = target_id;
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('unmute', caller_id, target_id, target_nickname);
    bot_message := format('🔊 %s heeft %s gedemutet.', caller_nickname, target_nickname);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'unmute', 'target', target_nickname,
      'message', bot_message);
  end if;

  -- ── /ban <nickname> [reden] ───────────────────────────────
  if p_command = 'ban' then
    if not public.chat_is_admin() then
      raise exception 'Alleen admins en owners kunnen /ban gebruiken.';
    end if;
    if exists (select 1 from public.chat_bans where user_id = target_id) then
      raise exception '"%s" is al gebanned.', target_nickname;
    end if;
    reason_val := btrim(coalesce(
      nullif(array_to_string(arg_parts[2:array_length(arg_parts,1)], ' '), ''),
      'Gebanned via /ban'
    ));
    insert into public.chat_bans (user_id, banned_by, created_at)
    values (target_id, caller_id, now());
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, message_content)
    values ('ban', caller_id, target_id, target_nickname, reason_val);
    bot_message := format('🔨 %s heeft %s gebanned. Reden: %s',
      caller_nickname, target_nickname, reason_val);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'ban', 'target', target_nickname,
      'message', bot_message);
  end if;

  -- ── /unban <nickname> ─────────────────────────────────────
  if p_command = 'unban' then
    if not public.chat_is_admin() then
      raise exception 'Alleen admins en owners kunnen /unban gebruiken.';
    end if;
    delete from public.chat_bans where user_id = target_id;
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('unban', caller_id, target_id, target_nickname);
    bot_message := format('✅ %s heeft %s geunbanned.', caller_nickname, target_nickname);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'unban', 'target', target_nickname,
      'message', bot_message);
  end if;

  -- ── /warn <nickname> <bericht> ────────────────────────────
  if p_command = 'warn' then
    if array_length(arg_parts, 1) < 2 then
      raise exception 'Gebruik: /warn <nickname> <bericht>';
    end if;
    reason_val := btrim(array_to_string(arg_parts[2:array_length(arg_parts,1)], ' '));
    if reason_val = '' then raise exception 'Vul een waarschuwingsbericht in.'; end if;
    bot_message := format('⚠️ %s heeft een waarschuwing gekregen van %s: %s',
      target_nickname, caller_nickname, reason_val);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, message_content)
    values ('mute', caller_id, target_id, target_nickname, 'Waarschuwing: ' || reason_val);
    return jsonb_build_object('ok', true, 'action', 'warn', 'target', target_nickname,
      'message', bot_message);
  end if;

  -- ── /kick <nickname> ──────────────────────────────────────
  -- Verwijdert de laatste 5 berichten van de gebruiker in de ruimte
  if p_command = 'kick' then
    with to_delete as (
      select id from public.chat_messages
      where room = p_room and user_id = target_id
      order by created_at desc
      limit 5
    )
    delete from public.chat_messages where id in (select id from to_delete);
    get diagnostics deleted_count = row_count;
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, message_content)
    values ('delete', caller_id, target_id, target_nickname,
            format('Kick: %s berichten verwijderd', deleted_count));
    bot_message := format('👟 %s is gekicked door %s (%s berichten verwijderd).',
      target_nickname, caller_nickname, deleted_count);
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (p_room, '⚙️ Systeembot', bot_message, null, clock_timestamp());
    return jsonb_build_object('ok', true, 'action', 'kick', 'target', target_nickname,
      'deleted', deleted_count, 'message', bot_message);
  end if;

  raise exception 'Onbekend commando: /%. Gebruik /help voor een overzicht.', p_command;
end;
$$;

revoke all on function public.chat_bot_command(text, text, text) from public, anon;
grant execute on function public.chat_bot_command(text, text, text) to authenticated;

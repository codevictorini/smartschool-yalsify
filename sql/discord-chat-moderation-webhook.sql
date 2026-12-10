-- Store a dedicated Discord webhook URL in Supabase Vault as
-- discord_chat_moderation_webhook before applying this migration.
-- This logs chat, moderation, account, role, reaction, report and profile events.

create extension if not exists pg_net with schema extensions;

create or replace function public.discord_chat_audit_send(
  p_title text,
  p_description text,
  p_fields jsonb default '[]'::jsonb,
  p_color integer default 5793266
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  webhook_url text;
  embed_fields jsonb;
begin
  select secret.decrypted_secret
    into webhook_url
  from vault.decrypted_secrets as secret
  where secret.name = 'discord_chat_moderation_webhook'
  limit 1;

  if webhook_url is null or btrim(webhook_url) = '' then
    return;
  end if;

  embed_fields := coalesce(p_fields, '[]'::jsonb) || jsonb_build_array(
    jsonb_build_object(
      'name', 'Tijdstip',
      'value', to_char(now() at time zone 'Europe/Brussels', 'DD-MM-YYYY HH24:MI:SS') || ' (Europe/Brussels)',
      'inline', false
    )
  );

  perform net.http_post(
    url := webhook_url,
    body := jsonb_build_object(
      'embeds', jsonb_build_array(jsonb_build_object(
        'title', left(coalesce(p_title, 'Chatactiviteit'), 256),
        'description', left(coalesce(p_description, ''), 4000),
        'color', coalesce(p_color, 5793266),
        'fields', embed_fields
      )),
      'allowed_mentions', jsonb_build_object('parse', jsonb_build_array())
    ),
    headers := jsonb_build_object('Content-Type', 'application/json'),
    timeout_milliseconds := 5000
  );
exception when others then
  raise warning 'Discord chatlog kon niet worden verstuurd: %', sqlerrm;
end;
$$;

create or replace function public.discord_chat_audit_user_label(p_user_id uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select nullif(btrim(profile.nickname), '')
     from public.chat_profiles as profile
     where profile.user_id = p_user_id),
    case when p_user_id is null then null else 'Account ' || left(p_user_id::text, 8) end,
    'Onbekende gebruiker'
  );
$$;

create or replace function public.forward_chat_moderation_to_discord()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  action_title text;
  detail_value text;
  embed_fields jsonb;
  action_color integer;
begin
  action_title := case new.action
    when 'mute' then '🔇 Gebruiker gemutet'
    when 'unmute' then '🔊 Gebruiker ontmutet'
    when 'ban' then '⛔ Gebruiker geband'
    when 'unban' then '✅ Ban opgeheven'
    when 'delete' then '🗑️ Bericht verwijderd'
    when 'edit' then '✏️ Bericht aangepast'
    when 'theme_create' then '🎨 Nieuw thema aangemaakt'
    else '🛡️ Moderatieactie'
  end;

  detail_value := coalesce(
    nullif(btrim(new.reason), ''),
    nullif(btrim(new.message_content), '')
  );

  embed_fields := jsonb_build_array(
    jsonb_build_object(
      'name', 'Uitgevoerd door',
      'value', left(public.discord_chat_audit_user_label(new.actor_user_id), 1024),
      'inline', true
    ),
    jsonb_build_object(
      'name', 'Betrokken account',
      'value', left(coalesce(nullif(new.target_nickname, ''), 'Onbekende gebruiker'), 1024),
      'inline', true
    )
  );

  if detail_value is not null then
    embed_fields := embed_fields || jsonb_build_array(jsonb_build_object(
      'name', case
        when new.action = 'delete' then 'Verwijderd bericht'
        when new.action = 'theme_create' then 'Thema'
        else 'Details'
      end,
      'value', left(detail_value, 1024),
      'inline', false
    ));
  end if;

  if new.action = 'edit' and nullif(btrim(new.previous_message_content), '') is not null then
    embed_fields := embed_fields || jsonb_build_array(
      jsonb_build_object('name', 'Vorige tekst', 'value', left(new.previous_message_content, 1024), 'inline', false),
      jsonb_build_object('name', 'Nieuwe tekst', 'value', left(coalesce(new.message_content, ''), 1024), 'inline', false)
    );
  end if;

  action_color := case new.action
    when 'ban' then 15158332
    when 'delete' then 15158332
    when 'mute' then 16753920
    when 'theme_create' then 5793266
    when 'unban' then 5763719
    when 'unmute' then 5763719
    else 9807270
  end;

  perform public.discord_chat_audit_send(
    action_title,
    'Er is een moderatieactie uitgevoerd in de Yalsify-chat.',
    embed_fields,
    action_color
  );
  return new;
end;
$$;

create or replace function public.discord_log_chat_message_sent()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  reply_summary text;
begin
  -- Berichten in de globale chat (algemeen) worden niet meer apart gelogd.
  if new.room not in ('counting') then
    return new;
  end if;

  if new.reply_to_message_id is not null then
    select left(reply.nickname || ': ' || reply.content, 900)
      into reply_summary
    from public.chat_messages as reply
    where reply.id = new.reply_to_message_id;
  end if;

  perform public.discord_chat_audit_send(
    '💬 Nieuw chatbericht',
    '**' || left(new.nickname, 100) || '** stuurde een bericht in **#' || left(new.room, 80) || '**.',
    jsonb_build_array(
      jsonb_build_object('name', 'Bericht', 'value', left(new.content, 1024), 'inline', false),
      jsonb_build_object('name', 'Gebruiker', 'value', left(public.discord_chat_audit_user_label(new.user_id), 1024), 'inline', true),
      jsonb_build_object('name', 'Ruimte', 'value', left(new.room, 1024), 'inline', true)
    ) || case
      when reply_summary is null then '[]'::jsonb
      else jsonb_build_array(jsonb_build_object('name', 'Antwoord op', 'value', reply_summary, 'inline', false))
    end,
    5793266
  );
  return new;
end;
$$;

create or replace function public.discord_log_role_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  row_data jsonb;
  target_user_id uuid;
  role_uuid uuid;
  role_name text;
  target_label text;
  actor_label text;
  event_title text;
  event_description text;
  event_color integer := 5793266;
begin
  row_data := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  target_user_id := nullif(row_data ->> 'user_id', '')::uuid;
  role_uuid := nullif(row_data ->> 'role_id', '')::uuid;
  actor_label := public.discord_chat_audit_user_label(auth.uid());

  if tg_table_name = 'chat_custom_roles' then
    role_name := coalesce(row_data ->> 'name', 'Onbekende rol');
    event_title := case tg_op
      when 'INSERT' then '🏷️ Rol aangemaakt'
      when 'DELETE' then '🗑️ Rol verwijderd'
      else '✏️ Rol aangepast'
    end;
    event_description := 'Een beheerder heeft een chatrol beheerd.';
    event_color := case when tg_op = 'DELETE' then 15158332 else 5793266 end;
  elsif tg_table_name = 'chat_user_custom_roles' then
    select role.name into role_name
    from public.chat_custom_roles as role
    where role.role_id = role_uuid;
    role_name := coalesce(role_name, 'Rol ' || left(role_uuid::text, 8));
    target_label := public.discord_chat_audit_user_label(target_user_id);
    event_title := case tg_op when 'DELETE' then '➖ Rol verwijderd bij gebruiker' else '➕ Rol toegevoegd aan gebruiker' end;
    event_description := '**' || left(actor_label, 100) || '** wijzigde een rol van **' || left(target_label, 100) || '**.';
    event_color := case when tg_op = 'DELETE' then 15158332 else 5763719 end;
  elsif tg_table_name in ('chat_admins', 'chat_moderators', 'chat_owners') then
    role_name := case tg_table_name
      when 'chat_admins' then 'Beheerder'
      when 'chat_moderators' then 'Moderator'
      else 'Eigenaar'
    end;
    target_label := public.discord_chat_audit_user_label(target_user_id);
    event_title := case tg_op when 'DELETE' then '➖ ' || role_name || ' verwijderd' else '➕ ' || role_name || ' toegewezen' end;
    event_description := '**' || left(actor_label, 100) || '** wijzigde de toegangsrol van **' || left(target_label, 100) || '**.';
    event_color := case when tg_op = 'DELETE' then 15158332 else 5763719 end;
  elsif tg_table_name = 'chat_role_rooms' then
    select role.name into role_name
    from public.chat_custom_roles as role
    where role.role_id = nullif(row_data ->> 'role_id', '')::uuid;
    role_name := coalesce(role_name, 'Onbekende rol');
    event_title := case tg_op when 'DELETE' then '🗑️ Rolruimte verwijderd' else '🚪 Rolruimte aangemaakt' end;
    event_description := 'Een rolgebonden chatruimte is beheerd.';
    event_color := case when tg_op = 'DELETE' then 15158332 else 5793266 end;
  else
    if tg_op = 'DELETE' then return old; else return new; end if;
  end if;

  perform public.discord_chat_audit_send(
    event_title,
    event_description,
    jsonb_build_array(
      jsonb_build_object('name', 'Rol', 'value', left(coalesce(role_name, 'Onbekend'), 1024), 'inline', true),
      jsonb_build_object('name', 'Uitgevoerd door', 'value', left(actor_label, 1024), 'inline', true)
    ) || case
      when target_label is null then '[]'::jsonb
      else jsonb_build_array(jsonb_build_object('name', 'Gebruiker', 'value', left(target_label, 1024), 'inline', true))
    end || case
      when tg_table_name = 'chat_role_rooms' then jsonb_build_array(jsonb_build_object('name', 'Ruimte', 'value', left(coalesce(row_data ->> 'name', 'Onbekend'), 1024), 'inline', true))
      else '[]'::jsonb
    end,
    event_color
  );

  if tg_op = 'DELETE' then return old; else return new; end if;
end;
$$;

create or replace function public.discord_log_account_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  row_data jsonb;
  account_id uuid;
  account_label text;
  provider_name text;
  event_title text;
begin
  row_data := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  account_id := nullif(row_data ->> 'id', '')::uuid;
  provider_name := coalesce(
    nullif(row_data -> 'raw_app_meta_data' ->> 'provider', ''),
    'onbekend'
  );
  account_label := coalesce(
    nullif(row_data -> 'raw_user_meta_data' ->> 'name', ''),
    nullif(row_data -> 'raw_user_meta_data' ->> 'full_name', ''),
    'Nieuw account'
  );
  event_title := case tg_op when 'DELETE' then '🗑️ Account verwijderd' else '👤 Account aangemaakt' end;

  perform public.discord_chat_audit_send(
    event_title,
    'Er is een account aangemaakt of verwijderd.',
    jsonb_build_array(
      jsonb_build_object('name', 'Account', 'value', left(account_label, 1024), 'inline', true),
      jsonb_build_object('name', 'Aanmeldmethode', 'value', left(provider_name, 1024), 'inline', true),
      jsonb_build_object('name', 'Accountcode', 'value', left(coalesce(account_id::text, 'onbekend'), 8), 'inline', true)
    ),
    case when tg_op = 'DELETE' then 15158332 else 5763719 end
  );

  if tg_op = 'DELETE' then return old; else return new; end if;
end;
$$;

create or replace function public.discord_log_chat_reaction()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  reaction_row jsonb;
  message_row record;
  actor_id uuid;
begin
  reaction_row := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  actor_id := nullif(reaction_row ->> 'user_id', '')::uuid;

  select message.room, message.nickname, message.content
    into message_row
  from public.chat_messages as message
  where message.id = nullif(reaction_row ->> 'message_id', '')::uuid;

  if not found or message_row.room not in ('algemeen', 'counting') then
    if tg_op = 'DELETE' then return old; else return new; end if;
  end if;

  perform public.discord_chat_audit_send(
    case tg_op when 'DELETE' then '↩️ Reactie verwijderd' else '😀 Reactie toegevoegd' end,
    '**' || left(public.discord_chat_audit_user_label(actor_id), 100) || '** ' ||
      case tg_op when 'DELETE' then 'verwijderde een reactie' else 'reageerde' end || ' in **#' || left(message_row.room, 80) || '**.',
    jsonb_build_array(
      jsonb_build_object('name', 'Emoji', 'value', left(reaction_row ->> 'emoji', 100), 'inline', true),
      jsonb_build_object('name', 'Bericht van', 'value', left(message_row.nickname, 100), 'inline', true),
      jsonb_build_object('name', 'Bericht', 'value', left(message_row.content, 900), 'inline', false)
    ),
    5793266
  );
  if tg_op = 'DELETE' then return old; else return new; end if;
end;
$$;

create or replace function public.discord_log_chat_report()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  reporter_label text;
  message_row record;
begin
  reporter_label := public.discord_chat_audit_user_label(new.reporter_user_id);
  select message.nickname, message.content, message.room
    into message_row
  from public.chat_messages as message
  where message.id = new.message_id;

  perform public.discord_chat_audit_send(
    '🚩 Chatbericht gemeld',
    '**' || left(reporter_label, 100) || '** heeft een chatbericht gemeld.',
    jsonb_build_array(
      jsonb_build_object('name', 'Bericht van', 'value', left(coalesce(message_row.nickname, 'Onbekend'), 100), 'inline', true),
      jsonb_build_object('name', 'Ruimte', 'value', left(coalesce(message_row.room, 'Onbekend'), 100), 'inline', true),
      jsonb_build_object('name', 'Bericht', 'value', left(coalesce(message_row.content, 'Bericht niet meer beschikbaar'), 1024), 'inline', false)
    ),
    16753920
  );
  return new;
end;
$$;

create or replace function public.discord_log_profile_name_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.nickname is not distinct from new.nickname then return new; end if;
  perform public.discord_chat_audit_send(
    '🪪 Chatnaam aangepast',
    '**' || left(coalesce(new.nickname, 'Onbekend'), 100) || '** heeft de chatnaam gewijzigd.',
    jsonb_build_array(
      jsonb_build_object('name', 'Vorige naam', 'value', left(coalesce(old.nickname, 'Onbekend'), 1024), 'inline', true),
      jsonb_build_object('name', 'Nieuwe naam', 'value', left(coalesce(new.nickname, 'Onbekend'), 1024), 'inline', true)
    ),
    5793266
  );
  return new;
end;
$$;

create or replace function public.discord_log_chat_pin_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  actor_id uuid;
begin
  if old.pinned_at is not distinct from new.pinned_at then return new; end if;
  if new.room not in ('algemeen', 'counting') then return new; end if;
  actor_id := case when new.pinned_at is null then old.pinned_by else new.pinned_by end;

  perform public.discord_chat_audit_send(
    case when new.pinned_at is null then '📌 Bericht losgemaakt' else '📌 Bericht vastgepind' end,
    '**' || left(public.discord_chat_audit_user_label(actor_id), 100) || '** wijzigde een vastgezet bericht in **#' || left(new.room, 80) || '**.',
    jsonb_build_array(
      jsonb_build_object('name', 'Bericht van', 'value', left(new.nickname, 100), 'inline', true),
      jsonb_build_object('name', 'Bericht', 'value', left(new.content, 1024), 'inline', false)
    ),
    5793266
  );
  return new;
end;
$$;

create or replace function public.discord_log_custom_emoji_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  emoji_row jsonb;
  actor_id uuid;
begin
  emoji_row := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
  actor_id := nullif(emoji_row ->> 'created_by', '')::uuid;
  perform public.discord_chat_audit_send(
    case tg_op when 'DELETE' then '🗑️ Eigen emoji verwijderd' else '✨ Eigen emoji aangemaakt' end,
    '**' || left(public.discord_chat_audit_user_label(actor_id), 100) || '** wijzigde de emoji-bibliotheek.',
    jsonb_build_array(jsonb_build_object('name', 'Emoji', 'value', left(coalesce(emoji_row ->> 'name', 'Onbekend'), 100), 'inline', true)),
    case when tg_op = 'DELETE' then 15158332 else 5793266 end
  );
  if tg_op = 'DELETE' then return old; else return new; end if;
end;
$$;

-- Keep set-user-role changes incremental, so unchanged roles do not produce false remove/add logs.
create or replace function public.chat_set_user_custom_roles(p_user_id uuid, p_role_ids uuid[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen de eigenaar kan aangepaste rollen beheren in Chatbeheer.';
  end if;
  if p_user_id is null or not exists (select 1 from auth.users where id = p_user_id)
     or (exists (select 1 from public.chat_owners where user_id = p_user_id) and p_user_id <> auth.uid()) then
    raise exception 'Dit account kan geen aangepaste rollen toegewezen krijgen.';
  end if;
  if p_role_ids is null then
    raise exception 'De rolkeuze ontbreekt.';
  end if;
  if exists (
    select 1 from unnest(p_role_ids) selected(role_id)
    where not exists (select 1 from public.chat_custom_roles role where role.role_id = selected.role_id)
  ) then
    raise exception 'Een geselecteerde rol bestaat niet meer.';
  end if;

  delete from public.chat_user_custom_roles as assigned
  where assigned.user_id = p_user_id
    and not (assigned.role_id = any(p_role_ids));

  insert into public.chat_user_custom_roles (user_id, role_id)
  select p_user_id, selected.role_id
  from (select distinct selected_role.role_id from unnest(p_role_ids) selected_role(role_id)) selected
  where not exists (
    select 1 from public.chat_user_custom_roles assigned
    where assigned.user_id = p_user_id and assigned.role_id = selected.role_id
  );
end;
$$;

revoke all on function public.discord_chat_audit_send(text, text, jsonb, integer) from public, anon, authenticated;
revoke all on function public.discord_chat_audit_user_label(uuid) from public, anon, authenticated;
revoke all on function public.forward_chat_moderation_to_discord() from public, anon, authenticated;
revoke all on function public.discord_log_chat_message_sent() from public, anon, authenticated;
revoke all on function public.discord_log_role_change() from public, anon, authenticated;
revoke all on function public.discord_log_account_change() from public, anon, authenticated;
revoke all on function public.discord_log_chat_reaction() from public, anon, authenticated;
revoke all on function public.discord_log_chat_report() from public, anon, authenticated;
revoke all on function public.discord_log_profile_name_change() from public, anon, authenticated;
revoke all on function public.discord_log_chat_pin_change() from public, anon, authenticated;
revoke all on function public.discord_log_custom_emoji_change() from public, anon, authenticated;

drop trigger if exists chat_moderation_logs_discord_webhook on public.chat_moderation_logs;
create trigger chat_moderation_logs_discord_webhook
  after insert on public.chat_moderation_logs
  for each row
  when (new.action in ('mute', 'unmute', 'ban', 'unban', 'delete', 'edit', 'theme_create'))
  execute function public.forward_chat_moderation_to_discord();

drop trigger if exists chat_messages_discord_audit on public.chat_messages;
create trigger chat_messages_discord_audit
  after insert on public.chat_messages
  for each row
  when (new.room in ('counting'))
  execute function public.discord_log_chat_message_sent();

drop trigger if exists chat_custom_roles_discord_audit on public.chat_custom_roles;
create trigger chat_custom_roles_discord_audit
  after insert or update or delete on public.chat_custom_roles
  for each row execute function public.discord_log_role_change();

drop trigger if exists chat_user_custom_roles_discord_audit on public.chat_user_custom_roles;
create trigger chat_user_custom_roles_discord_audit
  after insert or delete on public.chat_user_custom_roles
  for each row execute function public.discord_log_role_change();

drop trigger if exists chat_admins_discord_audit on public.chat_admins;
create trigger chat_admins_discord_audit after insert or delete on public.chat_admins
  for each row execute function public.discord_log_role_change();

drop trigger if exists chat_moderators_discord_audit on public.chat_moderators;
create trigger chat_moderators_discord_audit after insert or delete on public.chat_moderators
  for each row execute function public.discord_log_role_change();

drop trigger if exists chat_owners_discord_audit on public.chat_owners;
create trigger chat_owners_discord_audit after insert or delete on public.chat_owners
  for each row execute function public.discord_log_role_change();

drop trigger if exists chat_role_rooms_discord_audit on public.chat_role_rooms;
create trigger chat_role_rooms_discord_audit after insert or delete on public.chat_role_rooms
  for each row execute function public.discord_log_role_change();

drop trigger if exists auth_users_discord_audit on auth.users;
create trigger auth_users_discord_audit after insert or delete on auth.users
  for each row execute function public.discord_log_account_change();

drop trigger if exists chat_message_reactions_discord_audit on public.chat_message_reactions;
create trigger chat_message_reactions_discord_audit after insert or delete on public.chat_message_reactions
  for each row execute function public.discord_log_chat_reaction();

drop trigger if exists chat_message_reports_discord_audit on public.chat_message_reports;
create trigger chat_message_reports_discord_audit after insert on public.chat_message_reports
  for each row execute function public.discord_log_chat_report();

drop trigger if exists chat_profiles_discord_name_audit on public.chat_profiles;
create trigger chat_profiles_discord_name_audit after update of nickname on public.chat_profiles
  for each row execute function public.discord_log_profile_name_change();

drop trigger if exists chat_messages_discord_pin_audit on public.chat_messages;
create trigger chat_messages_discord_pin_audit after update of pinned_at on public.chat_messages
  for each row when (old.pinned_at is distinct from new.pinned_at)
  execute function public.discord_log_chat_pin_change();

drop trigger if exists chat_custom_emojis_discord_audit on public.chat_custom_emojis;
create trigger chat_custom_emojis_discord_audit after insert or delete on public.chat_custom_emojis
  for each row execute function public.discord_log_custom_emoji_change();


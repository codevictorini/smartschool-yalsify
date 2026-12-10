-- Reports van chatberichten weer naar Discord sturen via een webhook.
-- Draai dit script één keer in de Supabase SQL Editor.
--
-- Webhook-URL: bewaar die in Supabase Vault (Project Settings > Vault) als
--   discord_chat_reports_webhook      (aparte reports-webhook, aanbevolen)
-- of laat hem leeg: dan wordt de bestaande webhook
--   discord_chat_moderation_webhook   gebruikt.

create extension if not exists pg_net with schema extensions;

-- De tabel chat_message_reports en de functie chat_report_message bestaan al en blijven ongewijzigd.

create or replace function public.discord_report_send(p_title text, p_description text, p_fields jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  webhook_url text;
begin
  select s.decrypted_secret into webhook_url
  from vault.decrypted_secrets s
  where s.name in ('discord_chat_reports_webhook', 'discord_chat_moderation_webhook')
  order by (s.name = 'discord_chat_reports_webhook') desc
  limit 1;
  if webhook_url is null or btrim(webhook_url) = '' then
    raise warning 'Geen Discord-webhook gevonden in Vault voor reports.';
    return;
  end if;
  perform net.http_post(
    url := webhook_url,
    body := jsonb_build_object(
      'embeds', jsonb_build_array(jsonb_build_object(
        'title', left(p_title, 256),
        'description', left(p_description, 4000),
        'color', 16753920,
        'fields', p_fields || jsonb_build_array(jsonb_build_object(
          'name', 'Tijdstip',
          'value', to_char(now() at time zone 'Europe/Brussels', 'DD-MM-YYYY HH24:MI:SS') || ' (Europe/Brussels)',
          'inline', false
        ))
      )),
      'allowed_mentions', jsonb_build_object('parse', jsonb_build_array())
    ),
    headers := jsonb_build_object('Content-Type', 'application/json'),
    timeout_milliseconds := 5000
  );
exception when others then
  raise warning 'Report kon niet naar Discord worden gestuurd: %', sqlerrm;
end;
$$;
revoke all on function public.discord_report_send(text, text, jsonb) from public, anon, authenticated;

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
  select coalesce(
    (select nullif(btrim(p.nickname), '') from public.chat_profiles p where p.user_id = new.reporter_user_id),
    'Onbekende gebruiker'
  ) into reporter_label;
  select m.nickname, m.content, m.room into message_row
  from public.chat_messages m where m.id = new.message_id;
  perform public.discord_report_send(
    '🚩 Chatbericht gemeld',
    '**' || left(reporter_label, 100) || '** heeft een chatbericht gemeld.',
    jsonb_build_array(
      jsonb_build_object('name', 'Bericht van', 'value', left(coalesce(message_row.nickname, 'Onbekend'), 100), 'inline', true),
      jsonb_build_object('name', 'Ruimte', 'value', left(coalesce(message_row.room, 'Onbekend'), 100), 'inline', true),
      jsonb_build_object('name', 'Bericht', 'value', left(coalesce(message_row.content, 'Bericht niet meer beschikbaar'), 1024), 'inline', false)
    )
  );
  return new;
end;
$$;
revoke all on function public.discord_log_chat_report() from public, anon, authenticated;

drop trigger if exists chat_message_reports_discord_audit on public.chat_message_reports;
create trigger chat_message_reports_discord_audit
  after insert on public.chat_message_reports
  for each row execute function public.discord_log_chat_report();

notify pgrst, 'reload schema';

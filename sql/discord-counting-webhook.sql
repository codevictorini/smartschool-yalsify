-- Store a separate Discord webhook URL in Supabase Vault with the name
-- discord_counting_chat_webhook before running this migration.
create extension if not exists pg_net with schema extensions;

create or replace function public.forward_counting_chat_message_to_discord()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  webhook_url text;
  avatar_url text;
begin
  select secret.decrypted_secret
    into webhook_url
  from vault.decrypted_secrets as secret
  where secret.name = 'discord_counting_chat_webhook'
  limit 1;

  if webhook_url is null or btrim(webhook_url) = '' then
    raise exception 'Discord webhook secret discord_counting_chat_webhook is missing from Supabase Vault.';
  end if;

  if new.user_id is not null then
    select
      'https://ckyesuxrwsavqmqverdb.supabase.co/storage/v1/object/public/yalsify-chat-avatars/'
      || profile.avatar_path
      into avatar_url
    from public.chat_profiles as profile
    where profile.user_id = new.user_id
      and profile.avatar_path is not null
      and btrim(profile.avatar_path) <> '';
  end if;

  perform net.http_post(
    url := webhook_url,
    body := jsonb_build_object(
      'username', new.nickname,
      'content', new.content,
      'allowed_mentions', jsonb_build_object('parse', jsonb_build_array())
    ) || case
      when avatar_url is not null then jsonb_build_object('avatar_url', avatar_url)
      else '{}'::jsonb
    end,
    headers := jsonb_build_object('Content-Type', 'application/json'),
    timeout_milliseconds := 5000
  );

  return new;
end;
$$;

revoke all on function public.forward_counting_chat_message_to_discord()
  from public, anon, authenticated;

drop trigger if exists chat_messages_counting_discord_webhook on public.chat_messages;
create trigger chat_messages_counting_discord_webhook
  after insert on public.chat_messages
  for each row
  when (new.room = 'counting')
  execute function public.forward_counting_chat_message_to_discord();


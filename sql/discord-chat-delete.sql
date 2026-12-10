-- Keep Discord copies in sync when messages are removed from the Yalsify chat.
-- A periodic job handles the asynchronous Discord webhook responses and deletions.

create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

create table if not exists public.chat_discord_message_links (
  message_id uuid primary key,
  room text not null check (room in ('algemeen', 'counting')),
  post_request_id bigint not null,
  discord_message_id text,
  deleted_at timestamptz,
  delete_request_id bigint,
  created_at timestamptz not null default now()
);

alter table public.chat_discord_message_links enable row level security;
revoke all on table public.chat_discord_message_links from public, anon, authenticated;

create or replace function public.forward_global_chat_message_to_discord()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  webhook_url text;
  avatar_url text;
  discord_request_id bigint;
begin
  select secret.decrypted_secret
    into webhook_url
  from vault.decrypted_secrets as secret
  where secret.name = 'discord_global_chat_webhook'
  limit 1;

  if webhook_url is null or btrim(webhook_url) = '' then
    raise exception 'Discord webhook secret discord_global_chat_webhook is missing from Supabase Vault.';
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

  select net.http_post(
    url := webhook_url,
    params := jsonb_build_object('wait', 'true'),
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
  ) into discord_request_id;

  insert into public.chat_discord_message_links (
    message_id,
    room,
    post_request_id
  ) values (
    new.id,
    new.room,
    discord_request_id
  )
  on conflict (message_id) do update
    set room = excluded.room,
        post_request_id = excluded.post_request_id,
        discord_message_id = null,
        deleted_at = null,
        delete_request_id = null;

  return new;
end;
$$;

revoke all on function public.forward_global_chat_message_to_discord()
  from public, anon, authenticated;

drop trigger if exists chat_messages_discord_webhook on public.chat_messages;
create trigger chat_messages_discord_webhook
  after insert on public.chat_messages
  for each row
  when (new.room = 'algemeen')
  execute function public.forward_global_chat_message_to_discord();

create or replace function public.forward_counting_chat_message_to_discord()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  webhook_url text;
  avatar_url text;
  discord_request_id bigint;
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

  select net.http_post(
    url := webhook_url,
    params := jsonb_build_object('wait', 'true'),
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
  ) into discord_request_id;

  insert into public.chat_discord_message_links (
    message_id,
    room,
    post_request_id
  ) values (
    new.id,
    new.room,
    discord_request_id
  )
  on conflict (message_id) do update
    set room = excluded.room,
        post_request_id = excluded.post_request_id,
        discord_message_id = null,
        deleted_at = null,
        delete_request_id = null;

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

create or replace function public.process_discord_chat_message_deletions()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  pending record;
  webhook_url text;
  response_status integer;
  request_queued integer := 0;
begin
  update public.chat_discord_message_links as link
  set discord_message_id = response.content::jsonb ->> 'id'
  from net._http_response as response
  where link.discord_message_id is null
    and response.id = link.post_request_id
    and response.status_code between 200 and 299
    and response.content is not null
    and response.content <> '';

  for pending in
    select link.message_id, link.room, link.discord_message_id, link.delete_request_id
    from public.chat_discord_message_links as link
    where link.deleted_at is not null
    order by link.deleted_at
    limit 100
  loop
    if pending.discord_message_id is null then
      select response.status_code
        into response_status
      from net._http_response as response
      join public.chat_discord_message_links as link
        on link.post_request_id = response.id
      where link.message_id = pending.message_id
        and (response.status_code >= 400 or response.error_msg is not null)
      limit 1;

      if found then
        delete from public.chat_discord_message_links as link
        where link.message_id = pending.message_id;
      end if;
      continue;
    end if;

    if pending.delete_request_id is not null then
      select response.status_code
        into response_status
      from net._http_response as response
      where response.id = pending.delete_request_id
      limit 1;

      if not found then
        continue;
      end if;

      if (response_status between 200 and 299) or response_status = 404 then
        delete from public.chat_discord_message_links as link
        where link.message_id = pending.message_id;
      else
        update public.chat_discord_message_links as link
        set delete_request_id = null
        where link.message_id = pending.message_id;
      end if;
      continue;
    end if;

    select secret.decrypted_secret
      into webhook_url
    from vault.decrypted_secrets as secret
    where secret.name = case pending.room
      when 'counting' then 'discord_counting_chat_webhook'
      else 'discord_global_chat_webhook'
    end
    limit 1;

    if webhook_url is null or btrim(webhook_url) = '' then
      continue;
    end if;

    update public.chat_discord_message_links as link
    set delete_request_id = net.http_delete(
      url := rtrim(webhook_url, '/') || '/messages/' || pending.discord_message_id,
      timeout_milliseconds := 5000
    )
    where link.message_id = pending.message_id;

    if found then
      request_queued := request_queued + 1;
    end if;
  end loop;

  return request_queued;
end;
$$;

revoke all on function public.process_discord_chat_message_deletions()
  from public, anon, authenticated;

create or replace function public.queue_discord_chat_message_deletion()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.chat_discord_message_links as link
  set deleted_at = coalesce(link.deleted_at, now())
  where link.message_id = old.id;

  if found then
    perform public.process_discord_chat_message_deletions();
  end if;

  return old;
end;
$$;

revoke all on function public.queue_discord_chat_message_deletion()
  from public, anon, authenticated;

drop trigger if exists chat_messages_discord_delete on public.chat_messages;
create trigger chat_messages_discord_delete
  after delete on public.chat_messages
  for each row
  when (old.room in ('algemeen', 'counting'))
  execute function public.queue_discord_chat_message_deletion();

select cron.schedule(
  'process-discord-chat-message-deletions',
  '* * * * *',
  'select public.process_discord_chat_message_deletions();'
);


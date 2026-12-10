-- Stuurt niet langer voor elk bericht in de globale chat (algemeen) een logbericht naar Discord.
-- De webhook die het bericht zelf doorstuurt (discord-global-chat-webhook.sql) blijft ongewijzigd.
-- Draai dit eenmalig in Supabase > SQL Editor.
drop trigger if exists chat_messages_discord_audit on public.chat_messages;
create trigger chat_messages_discord_audit
  after insert on public.chat_messages
  for each row
  when (new.room in ('counting'))
  execute function public.discord_log_chat_message_sent();

create or replace function public.discord_log_chat_message_sent()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  reply_summary text;
begin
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

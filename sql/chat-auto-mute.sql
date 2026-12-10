-- Automatische mute: meer dan 5 geblokkeerde berichten in 2 minuten = 2 minuten gedempt.
-- Draai dit script één keer in de Supabase SQL Editor.

alter table public.chat_mutes add column if not exists reason text;
alter table public.chat_moderation_logs add column if not exists reason text;

create or replace function public.chat_auto_mute_on_blocked_word()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent_count integer;
  nick text;
begin
  if new.attempt_type is distinct from 'message' or new.user_id is null then
    return new;
  end if;
  -- Owners, admins en moderators worden nooit automatisch gedempt.
  if exists (select 1 from public.chat_owners o where o.user_id = new.user_id)
     or exists (select 1 from public.chat_admins a where a.user_id = new.user_id)
     or exists (select 1 from public.chat_moderators m where m.user_id = new.user_id) then
    return new;
  end if;
  select count(*) into recent_count
  from public.chat_blocked_word_attempts a
  where a.user_id = new.user_id
    and a.attempt_type = 'message'
    and a.created_at > now() - interval '2 minutes';
  if recent_count <= 5 then
    return new;
  end if;
  -- Al gedempt? Dan niets doen.
  if exists (
    select 1 from public.chat_mutes mu
    where mu.user_id = new.user_id and mu.expires_at > now()
  ) then
    return new;
  end if;
  insert into public.chat_mutes (user_id, muted_by, expires_at, reason)
  values (new.user_id, new.user_id, now() + interval '2 minutes', 'Te veel ongepaste woorden in korte tijd')
  on conflict (user_id) do update
    set muted_by = excluded.muted_by,
        expires_at = excluded.expires_at,
        reason = excluded.reason,
        created_at = now();
  nick := coalesce(nullif(btrim(new.nickname), ''), 'Onbekende gebruiker');
  insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, reason)
  values ('mute', null, new.user_id, nick, 'Automatisch: meer dan 5 ongepaste woorden in 2 minuten');
  return new;
end;
$$;

drop trigger if exists chat_auto_mute_on_blocked_word_trg on public.chat_blocked_word_attempts;
create trigger chat_auto_mute_on_blocked_word_trg
  after insert on public.chat_blocked_word_attempts
  for each row execute function public.chat_auto_mute_on_blocked_word();

notify pgrst, 'reload schema';

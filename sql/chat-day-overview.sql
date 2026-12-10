-- Dagoverzicht voor het chatbeheer: berichten, actieve chatters, nieuwe accounts en logins per dag.
-- Draai dit script één keer in de Supabase SQL Editor.

create or replace function public.chat_day_overview(p_day date default null)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  day_value date := coalesce(p_day, (now() at time zone 'Europe/Brussels')::date);
  day_start timestamptz := (day_value::timestamp at time zone 'Europe/Brussels');
  day_end timestamptz := ((day_value + 1)::timestamp at time zone 'Europe/Brussels');
  message_count integer;
  chatter_count integer;
  account_count integer;
  session_count integer := 0;
  audit_count integer := 0;
begin
  if auth.uid() is null
     or not (
       public.chat_is_owner()
       or exists (select 1 from public.chat_admins a where a.user_id = auth.uid())
       or exists (select 1 from public.chat_moderators m where m.user_id = auth.uid())
     ) then
    raise exception 'Alleen staff kan het dagoverzicht bekijken.';
  end if;

  select count(*), count(distinct m.user_id) into message_count, chatter_count
  from public.chat_messages m
  where m.user_id is not null and m.created_at >= day_start and m.created_at < day_end;

  select count(*) into account_count
  from auth.users u
  where u.created_at >= day_start and u.created_at < day_end;

  begin
    select count(*) into session_count
    from auth.sessions s
    where s.created_at >= day_start and s.created_at < day_end;
  exception when others then
    session_count := 0;
  end;

  begin
    select count(*) into audit_count
    from auth.audit_log_entries l
    where l.created_at >= day_start and l.created_at < day_end
      and l.payload ->> 'action' = 'login';
  exception when others then
    audit_count := 0;
  end;

  return jsonb_build_object(
    'day', day_value,
    'messages', message_count,
    'chatters', chatter_count,
    'new_accounts', account_count,
    'logins', greatest(session_count, audit_count)
  );
end;
$$;

revoke all on function public.chat_day_overview(date) from public, anon;
grant execute on function public.chat_day_overview(date) to authenticated;

notify pgrst, 'reload schema';

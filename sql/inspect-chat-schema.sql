-- Read-only inventory for generating a data-preserving chat setup migration.

select
  c.table_name,
  c.column_name,
  c.data_type,
  c.is_nullable,
  c.column_default
from information_schema.columns c
where c.table_schema = 'public'
  and (c.table_name like 'chat_%' or c.table_name = 'ss_chat_messages')
order by c.table_name, c.ordinal_position;

select
  p.proname as function_name,
  pg_get_function_identity_arguments(p.oid) as arguments,
  pg_get_functiondef(p.oid) as definition
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname = 'public'
  and p.prokind = 'f'
  and (
    p.proname like 'chat_%role%'
    or p.proname like 'chat_%room%'
    or p.proname like 'chat_%profile%'
    or p.proname in ('chat_list_rooms', 'chat_list_messages', 'chat_send_message', 'chat_get_role_context')
  )
order by p.proname, pg_get_function_identity_arguments(p.oid);

select
  t.relname as table_name,
  p.polname as policy_name,
  p.polcmd as command,
  pg_get_expr(p.polqual, p.polrelid) as using_expression,
  pg_get_expr(p.polwithcheck, p.polrelid) as check_expression
from pg_policy p
join pg_class t on t.oid = p.polrelid
join pg_namespace n on n.oid = t.relnamespace
where n.nspname = 'public'
  and (t.relname like 'chat_%' or t.relname = 'ss_chat_messages')
order by t.relname, p.polname;

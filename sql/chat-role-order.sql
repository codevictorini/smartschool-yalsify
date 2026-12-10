-- Volgorde van rollen: de owner bepaalt welke rol boven welke staat.
-- Draai dit script één keer in de Supabase SQL Editor.

create table if not exists public.chat_role_order (
  role_id uuid primary key references public.chat_custom_roles(role_id) on delete cascade,
  position integer not null
);
alter table public.chat_role_order enable row level security;
revoke all on public.chat_role_order from public, anon, authenticated;

create or replace function public.chat_set_role_order(p_role_ids uuid[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen de owner kan de volgorde van rollen aanpassen.';
  end if;
  if p_role_ids is null or array_length(p_role_ids, 1) is null then
    raise exception 'Ongeldige rolvolgorde.';
  end if;
  delete from public.chat_role_order where true;
  insert into public.chat_role_order (role_id, position)
  select u.role_id, u.ord::integer
  from unnest(p_role_ids) with ordinality as u(role_id, ord)
  where exists (select 1 from public.chat_custom_roles r where r.role_id = u.role_id);
end;
$$;

create or replace function public.chat_list_custom_roles()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner()
     and not public.chat_has_permission('assign_roles')
     and not public.chat_has_permission('manage_rooms') then
    raise exception 'Je mag geen rollen bekijken of toewijzen.';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'role_id', r.role_id,
      'name', r.name,
      'badge_label', r.badge_label,
      'badge_color', r.badge_color,
      'permissions', r.permissions,
      'user_ids', coalesce((
        select jsonb_agg(ur.user_id)
        from public.chat_user_custom_roles ur
        where ur.role_id = r.role_id
      ), '[]'::jsonb)
    ) order by coalesce(o.position, 100000), lower(r.name))
    from public.chat_custom_roles r
    left join public.chat_role_order o on o.role_id = r.role_id
  ), '[]'::jsonb);
end;
$$;

revoke all on function public.chat_set_role_order(uuid[]) from public, anon;
revoke all on function public.chat_list_custom_roles() from public, anon;
grant execute on function public.chat_set_role_order(uuid[]) to authenticated;
grant execute on function public.chat_list_custom_roles() to authenticated;

notify pgrst, 'reload schema';

-- Iedereen die is ingelogd mag de volgorde lezen (nodig voor de hoogste rol in het profiel).
create or replace function public.chat_role_positions()
returns table (role_id uuid, role_position integer)
language sql
stable
security definer
set search_path = ''
as $$
  select o.role_id, o."position" as role_position from public.chat_role_order o;
$$;
revoke all on function public.chat_role_positions() from public, anon;
grant execute on function public.chat_role_positions() to authenticated;

notify pgrst, 'reload schema';

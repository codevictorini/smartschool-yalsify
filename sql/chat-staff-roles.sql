-- Admin en Moderator als echte rollen in de database, zichtbaar en aanpasbaar bij Rollen beheren (alleen de owner).
-- Voorwaarde: draai eerst sql/chat-staff-badges.sql en sql/chat-member-role.sql.
-- - De rollen Admin en Moderator worden aangemaakt (of gekoppeld als ze al bestaan).
-- - Wie nu admin of moderator is, krijgt de bijbehorende rol; later volgt dat automatisch.
-- - Niemand kan ze verwijderen of handmatig toewijzen: de rol volgt wie Admin of Moderator is.
-- - Badge (tekst, kleur, effect) en machtigingen van de rol zijn door de owner aan te passen.
-- Veilig om opnieuw te draaien. Draai eenmalig in Supabase > SQL Editor.

do $$
begin
  if to_regclass('public.chat_staff_badge_settings') is null
     or to_regclass('public.chat_member_role_ref') is null then
    raise exception 'Draai eerst chat-staff-badges.sql en chat-member-role.sql.';
  end if;
end;
$$;

drop trigger if exists chat_protect_member_role_guard on public.chat_custom_roles;

-- 1. Koppeling tussen Admin/Moderator en hun rol.
create table if not exists public.chat_staff_role_ref (
  kind text primary key check (kind in ('admin', 'moderator')),
  role_id uuid not null references public.chat_custom_roles(role_id) on delete restrict
);
alter table public.chat_staff_role_ref enable row level security;
revoke all on public.chat_staff_role_ref from public, anon, authenticated;

-- 2. De rollen aanmaken of koppelen, en de huidige admins en moderators eraan geven.
do $$
declare
  kind_name text;
  role_name text;
  settings record;
  rid uuid;
  first_setup boolean;
begin
  for kind_name, role_name in
    select * from (values ('admin', 'Admin'), ('moderator', 'Moderator')) as t(k, n)
  loop
    select role_id into rid from public.chat_staff_role_ref where kind = kind_name;
    first_setup := rid is null;
    if first_setup then
      select * into settings from public.chat_staff_badge_settings where role = kind_name;
      select role_id into rid from public.chat_custom_roles where lower(name) = lower(role_name) limit 1;
      if rid is null then
        insert into public.chat_custom_roles (name, badge_label, badge_color, permissions)
        values (
          role_name,
          coalesce(settings.badge_label, upper(left(role_name, 5))),
          coalesce(settings.badge_color, '#344256'),
          jsonb_build_object(
            'badge_color_2', coalesce(settings.badge_color_2, settings.badge_color, '#344256'),
            'badge_effect', coalesce(settings.badge_effect, 'solid')
          )
        )
        returning role_id into rid;
      end if;
      insert into public.chat_staff_role_ref (kind, role_id) values (kind_name, rid);
    end if;
  end loop;
end;
$$;

-- Huidige admins en moderators krijgen de rol (de koppeling gebeurt bij elke run opnieuw, zodat alles klopt).
insert into public.chat_user_custom_roles (user_id, role_id)
select a.user_id, r.role_id
from public.chat_admins a
join public.chat_staff_role_ref r on r.kind = 'admin'
on conflict (user_id, role_id) do nothing;

insert into public.chat_user_custom_roles (user_id, role_id)
select m.user_id, r.role_id
from public.chat_moderators m
join public.chat_staff_role_ref r on r.kind = 'moderator'
on conflict (user_id, role_id) do nothing;

-- 3. De rol volgt automatisch wie admin of moderator is.
create or replace function public.chat_sync_staff_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  kind_name text := case tg_table_name when 'chat_admins' then 'admin' else 'moderator' end;
  rid uuid;
begin
  select role_id into rid from public.chat_staff_role_ref where kind = kind_name;
  if rid is null then
    return coalesce(new, old);
  end if;
  if tg_op = 'INSERT' then
    insert into public.chat_user_custom_roles (user_id, role_id)
    values (new.user_id, rid)
    on conflict (user_id, role_id) do nothing;
    return new;
  end if;
  delete from public.chat_user_custom_roles where user_id = old.user_id and role_id = rid;
  return old;
end;
$$;

drop trigger if exists chat_sync_staff_role_admins on public.chat_admins;
create trigger chat_sync_staff_role_admins
  after insert or delete on public.chat_admins
  for each row execute function public.chat_sync_staff_role();

drop trigger if exists chat_sync_staff_role_moderators on public.chat_moderators;
create trigger chat_sync_staff_role_moderators
  after insert or delete on public.chat_moderators
  for each row execute function public.chat_sync_staff_role();

-- Handmatig toewijzen van Admin/Moderator bij Rollen beheren is niet de bedoeling:
-- de rol volgt wie admin of moderator is. (Nested triggers en het verwijderen van een account mogen wel.)
create or replace function public.chat_guard_staff_role_assignment()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target uuid := coalesce(new.role_id, old.role_id);
begin
  if pg_trigger_depth() > 1 then
    return coalesce(new, old);
  end if;
  if exists (select 1 from public.chat_staff_role_ref r where r.role_id = target) then
    raise exception 'De rol Admin of Moderator volgt automatisch wie admin of moderator is en kan hier niet worden toegewezen.';
  end if;
  return coalesce(new, old);
end;
$$;

drop trigger if exists chat_guard_staff_role_assignment_trg on public.chat_user_custom_roles;
create trigger chat_guard_staff_role_assignment_trg
  before insert or delete on public.chat_user_custom_roles
  for each row execute function public.chat_guard_staff_role_assignment();

-- 4. Wat de owner bij de rol instelt, bepaalt hoe de badge in de chat eruitziet.
create or replace function public.chat_sync_staff_badge_from_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  kind_name text;
  color2 text;
  effect text;
begin
  select kind into kind_name from public.chat_staff_role_ref where role_id = new.role_id;
  if kind_name is null then
    return new;
  end if;
  color2 := coalesce(new.permissions ->> 'badge_color_2', new.badge_color);
  effect := coalesce(new.permissions ->> 'badge_effect', 'solid');
  if color2 !~ '^#[0-9A-Fa-f]{6}$' then color2 := new.badge_color; end if;
  if effect not in ('solid', 'gradient', 'rainbow') then effect := 'solid'; end if;
  insert into public.chat_staff_badge_settings (role, badge_label, badge_color, badge_color_2, badge_effect, updated_at)
  values (kind_name, new.badge_label, new.badge_color, lower(color2), effect, now())
  on conflict (role) do update
    set badge_label = excluded.badge_label,
        badge_color = excluded.badge_color,
        badge_color_2 = excluded.badge_color_2,
        badge_effect = excluded.badge_effect,
        updated_at = excluded.updated_at;
  return new;
end;
$$;

drop trigger if exists chat_sync_staff_badge_from_role_trg on public.chat_custom_roles;
create trigger chat_sync_staff_badge_from_role_trg
  after insert or update on public.chat_custom_roles
  for each row execute function public.chat_sync_staff_badge_from_role();

-- Eenmalig (voor de beveiliging aan staat): de badge-instellingen komen nu uit de rollen.
update public.chat_custom_roles set updated_at = updated_at
where role_id in (select role_id from public.chat_staff_role_ref);

-- 5. Beveiliging van de vaste rollen (Member, Admin, Moderator): niet te verwijderen, alleen de owner past aan.
create or replace function public.chat_protect_member_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  fixed boolean;
begin
  fixed := exists (select 1 from public.chat_member_role_ref r where r.role_id = old.role_id)
        or exists (select 1 from public.chat_staff_role_ref r where r.role_id = old.role_id);
  if not fixed then
    return coalesce(new, old);
  end if;
  if tg_op = 'DELETE' then
    raise exception 'Deze rol is vast en kan niet worden verwijderd.';
  end if;
  return new;
end;
$$;

create trigger chat_protect_member_role_guard
  before update or delete on public.chat_custom_roles
  for each row execute function public.chat_protect_member_role();

notify pgrst, 'reload schema';

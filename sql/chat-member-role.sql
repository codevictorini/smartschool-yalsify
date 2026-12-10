-- Automatische rol "Member": iedereen krijgt hem bij het aanmaken van een account,
-- en alle bestaande accounts krijgen hem de eerste keer dat dit script draait.
-- De rol geeft het recht om een profielbanner in te stellen (machtiging manage_banner).
-- Alleen de owner kan de rol aanpassen (ook de naam, badge, kleur en machtigingen).
-- De rol kan door niemand worden verwijderd. Een owner kan hem wel bij een persoon weghalen.
-- Het script is veilig om opnieuw te draaien: aanpassingen van de owner en weggehaalde rollen blijven staan.
-- Draai dit eenmalig in Supabase > SQL Editor.

drop trigger if exists chat_protect_member_role_guard on public.chat_custom_roles;

-- Verwijzing naar de vaste rol. De rol wordt herkend aan zijn id, niet aan zijn naam.
create table if not exists public.chat_member_role_ref (
  singleton boolean primary key default true check (singleton),
  role_id uuid not null references public.chat_custom_roles(role_id) on delete restrict
);
alter table public.chat_member_role_ref enable row level security;
revoke all on public.chat_member_role_ref from public, anon, authenticated;

do $$
declare
  member_role uuid;
  first_setup boolean := false;
begin
  select role_id into member_role from public.chat_member_role_ref where singleton;
  if member_role is null then
    first_setup := true;
    select role_id into member_role from public.chat_custom_roles where lower(name) = 'member' limit 1;
    if member_role is null then
      insert into public.chat_custom_roles (name, badge_label, badge_color, permissions)
      values ('Member', 'MEMBER', '#6b7280', '{"manage_banner": true}'::jsonb)
      returning role_id into member_role;
    else
      update public.chat_custom_roles
      set permissions = permissions || '{"manage_banner": true}'::jsonb, updated_at = now()
      where role_id = member_role;
    end if;
    insert into public.chat_member_role_ref (singleton, role_id) values (true, member_role);
  end if;

  -- Alleen de eerste keer: alle bestaande accounts krijgen de rol.
  if first_setup then
    insert into public.chat_user_custom_roles (user_id, role_id)
    select u.id, member_role from auth.users u
    on conflict (user_id, role_id) do nothing;
  end if;
end;
$$;

-- Nieuwe accounts krijgen de rol meteen bij het aanmaken.
create or replace function public.chat_assign_member_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  member_role uuid;
begin
  begin
    select role_id into member_role from public.chat_member_role_ref where singleton;
    if member_role is not null then
      insert into public.chat_user_custom_roles (user_id, role_id)
      values (new.id, member_role)
      on conflict (user_id, role_id) do nothing;
    end if;
  exception when others then
    null; -- een fout hier mag het aanmaken van een account nooit blokkeren
  end;
  return new;
end;
$$;

drop trigger if exists chat_assign_member_role_on_signup on auth.users;
create trigger chat_assign_member_role_on_signup
  after insert on auth.users
  for each row execute function public.chat_assign_member_role();

-- Beveiliging: de rol kan niet worden verwijderd. Aanpassen kan altijd (opslaan is al alleen voor de owner).
create or replace function public.chat_protect_member_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  member_role uuid;
begin
  select role_id into member_role from public.chat_member_role_ref where singleton;
  if tg_op = 'DELETE' then
    if old.role_id = member_role then
      raise exception 'De rol Member is vast en kan niet worden verwijderd.';
    end if;
    return old;
  end if;
  return new;
end;
$$;

create trigger chat_protect_member_role_guard
  before update or delete on public.chat_custom_roles
  for each row execute function public.chat_protect_member_role();

notify pgrst, 'reload schema';

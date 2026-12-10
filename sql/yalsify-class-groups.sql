-- Yalsify klasgroepen: een eigenaar maakt een groep en deelt een join-link.
-- Leden zien elkaars gemiddelde per vak (geen afzonderlijke punten).
-- Voer dit bestand één keer uit in de Supabase SQL-editor.

create table if not exists public.class_groups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null,
  name text not null check (char_length(name) between 1 and 40),
  join_code text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.class_group_members (
  group_id uuid not null references public.class_groups(id) on delete cascade,
  user_id uuid not null,
  display_name text not null check (char_length(display_name) between 1 and 30),
  courses jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

alter table public.class_groups enable row level security;
alter table public.class_group_members enable row level security;
revoke all on public.class_groups from anon, authenticated;
revoke all on public.class_group_members from anon, authenticated;

create or replace function public.class_group_check_courses(p_courses jsonb)
returns void language plpgsql immutable as $$
begin
  if p_courses is null or jsonb_typeof(p_courses) <> 'array' or jsonb_array_length(p_courses) > 80 then
    raise exception 'Ongeldige vakgegevens.';
  end if;
end $$;

create or replace function public.class_group_new_code()
returns text language plpgsql volatile as $$
declare code text;
begin
  loop
    code := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 8));
    exit when not exists (select 1 from public.class_groups where join_code = code);
  end loop;
  return code;
end $$;

create or replace function public.class_group_create(p_name text, p_display_name text, p_courses jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); gid uuid; code text;
begin
  if uid is null then raise exception 'Log in om een klasgroep te maken.'; end if;
  p_name := btrim(coalesce(p_name, ''));
  p_display_name := btrim(coalesce(p_display_name, ''));
  if char_length(p_name) not between 1 and 40 then raise exception 'Geef de klasgroep een naam (maximaal 40 tekens).'; end if;
  if char_length(p_display_name) not between 1 and 30 then raise exception 'Geef je naam op (maximaal 30 tekens).'; end if;
  perform public.class_group_check_courses(p_courses);
  if (select count(*) from public.class_groups where owner_id = uid) >= 10 then
    raise exception 'Je kunt maximaal 10 klasgroepen beheren.';
  end if;
  code := public.class_group_new_code();
  insert into public.class_groups (owner_id, name, join_code) values (uid, p_name, code) returning id into gid;
  insert into public.class_group_members (group_id, user_id, display_name, courses) values (gid, uid, p_display_name, p_courses);
  return jsonb_build_object('id', gid, 'name', p_name, 'join_code', code);
end $$;

create or replace function public.class_group_join(p_code text, p_display_name text, p_courses jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); g public.class_groups;
begin
  if uid is null then raise exception 'Log in om een klasgroep te joinen.'; end if;
  p_display_name := btrim(coalesce(p_display_name, ''));
  if char_length(p_display_name) not between 1 and 30 then raise exception 'Geef je naam op (maximaal 30 tekens).'; end if;
  perform public.class_group_check_courses(p_courses);
  select * into g from public.class_groups where join_code = upper(btrim(coalesce(p_code, '')));
  if not found then raise exception 'Deze klasgroep bestaat niet (meer). Controleer de link.'; end if;
  if not exists (select 1 from public.class_group_members where group_id = g.id and user_id = uid)
     and (select count(*) from public.class_group_members where group_id = g.id) >= 80 then
    raise exception 'Deze klasgroep is vol.';
  end if;
  insert into public.class_group_members (group_id, user_id, display_name, courses)
  values (g.id, uid, p_display_name, p_courses)
  on conflict (group_id, user_id) do update
    set display_name = excluded.display_name, courses = excluded.courses, updated_at = now();
  return jsonb_build_object('id', g.id, 'name', g.name);
end $$;

create or replace function public.class_group_update(p_group uuid, p_display_name text, p_courses jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Log in om je gegevens bij te werken.'; end if;
  p_display_name := btrim(coalesce(p_display_name, ''));
  if char_length(p_display_name) not between 1 and 30 then raise exception 'Geef je naam op (maximaal 30 tekens).'; end if;
  perform public.class_group_check_courses(p_courses);
  update public.class_group_members
     set display_name = p_display_name, courses = p_courses, updated_at = now()
   where group_id = p_group and user_id = uid;
end $$;

create or replace function public.class_group_list()
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Log in om je klasgroepen te zien.'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', g.id, 'name', g.name, 'is_owner', g.owner_id = uid,
      'member_count', (select count(*) from public.class_group_members m2 where m2.group_id = g.id)
    ) order by g.name)
    from public.class_groups g
    join public.class_group_members m on m.group_id = g.id and m.user_id = uid
  ), '[]'::jsonb);
end $$;

create or replace function public.class_group_get(p_group uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare uid uuid := auth.uid(); g public.class_groups;
begin
  if uid is null then raise exception 'Log in om je klasgroep te zien.'; end if;
  select * into g from public.class_groups where id = p_group;
  if not found or not exists (select 1 from public.class_group_members where group_id = p_group and user_id = uid) then
    raise exception 'Je zit niet (meer) in deze klasgroep.';
  end if;
  return jsonb_build_object(
    'id', g.id, 'name', g.name, 'is_owner', g.owner_id = uid,
    'join_code', case when g.owner_id = uid then g.join_code else null end,
    'members', coalesce((
      select jsonb_agg(jsonb_build_object(
        'user_id', m.user_id, 'name', m.display_name, 'courses', m.courses,
        'is_owner', m.user_id = g.owner_id, 'me', m.user_id = uid, 'updated_at', m.updated_at
      ) order by (m.user_id = g.owner_id) desc, m.display_name)
      from public.class_group_members m where m.group_id = g.id
    ), '[]'::jsonb)
  );
end $$;

create or replace function public.class_group_remove_member(p_group uuid, p_user uuid)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if not exists (select 1 from public.class_groups where id = p_group and owner_id = uid) then
    raise exception 'Alleen de eigenaar kan leden verwijderen.';
  end if;
  if p_user = uid then raise exception 'Je kunt jezelf niet verwijderen. Verwijder de klasgroep zelf.'; end if;
  delete from public.class_group_members where group_id = p_group and user_id = p_user;
end $$;

create or replace function public.class_group_leave(p_group uuid)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  if exists (select 1 from public.class_groups where id = p_group and owner_id = uid) then
    raise exception 'De eigenaar kan niet vertrekken. Verwijder de klasgroep.';
  end if;
  delete from public.class_group_members where group_id = p_group and user_id = uid;
end $$;

create or replace function public.class_group_delete(p_group uuid)
returns void language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid();
begin
  delete from public.class_groups where id = p_group and owner_id = uid;
  if not found then raise exception 'Alleen de eigenaar kan de klasgroep verwijderen.'; end if;
end $$;

create or replace function public.class_group_regenerate_code(p_group uuid)
returns text language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); code text;
begin
  if not exists (select 1 from public.class_groups where id = p_group and owner_id = uid) then
    raise exception 'Alleen de eigenaar kan de link vernieuwen.';
  end if;
  code := public.class_group_new_code();
  update public.class_groups set join_code = code where id = p_group;
  return code;
end $$;

revoke all on function public.class_group_create(text, text, jsonb) from public, anon;
revoke all on function public.class_group_join(text, text, jsonb) from public, anon;
revoke all on function public.class_group_update(uuid, text, jsonb) from public, anon;
revoke all on function public.class_group_list() from public, anon;
revoke all on function public.class_group_get(uuid) from public, anon;
revoke all on function public.class_group_remove_member(uuid, uuid) from public, anon;
revoke all on function public.class_group_leave(uuid) from public, anon;
revoke all on function public.class_group_delete(uuid) from public, anon;
revoke all on function public.class_group_regenerate_code(uuid) from public, anon;
grant execute on function public.class_group_create(text, text, jsonb) to authenticated;
grant execute on function public.class_group_join(text, text, jsonb) to authenticated;
grant execute on function public.class_group_update(uuid, text, jsonb) to authenticated;
grant execute on function public.class_group_list() to authenticated;
grant execute on function public.class_group_get(uuid) to authenticated;
grant execute on function public.class_group_remove_member(uuid, uuid) to authenticated;
grant execute on function public.class_group_leave(uuid) to authenticated;
grant execute on function public.class_group_delete(uuid) to authenticated;
grant execute on function public.class_group_regenerate_code(uuid) to authenticated;

-- Admin- en Mod-badge aanpasbaar voor de owner (tekst, kleuren en effect).
-- Draai dit eenmalig in Supabase > SQL Editor. Veilig om opnieuw te draaien.

-- 1. Instellingen per rol.
create table if not exists public.chat_staff_badge_settings (
  role text primary key check (role in ('admin', 'moderator')),
  badge_label text not null check (char_length(btrim(badge_label)) between 1 and 16),
  badge_color text not null check (badge_color ~ '^#[0-9A-Fa-f]{6}$'),
  badge_color_2 text not null check (badge_color_2 ~ '^#[0-9A-Fa-f]{6}$'),
  badge_effect text not null default 'solid' check (badge_effect in ('solid', 'gradient', 'rainbow')),
  updated_at timestamptz not null default now()
);
insert into public.chat_staff_badge_settings (role, badge_label, badge_color, badge_color_2)
values ('admin', 'ADMIN', '#344256', '#344256'),
       ('moderator', 'MOD', '#267454', '#267454')
on conflict (role) do nothing;
alter table public.chat_staff_badge_settings enable row level security;
revoke all on public.chat_staff_badge_settings from public, anon, authenticated;

-- 2. Ophalen en opslaan (alleen de owner).
create or replace function public.chat_staff_badge_get()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.chat_is_owner() then
    raise exception 'Alleen owners kunnen de Admin- en Mod-badge bekijken.';
  end if;
  return coalesce((
    select jsonb_object_agg(s.role, jsonb_build_object(
      'badge_label', s.badge_label,
      'badge_color', s.badge_color,
      'badge_color_2', s.badge_color_2,
      'badge_effect', s.badge_effect
    ))
    from public.chat_staff_badge_settings s
  ), '{}'::jsonb);
end;
$$;

create or replace function public.chat_staff_badge_save(
  p_role text,
  p_badge_label text,
  p_badge_color text,
  p_badge_color_2 text,
  p_badge_effect text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.chat_is_owner() then
    raise exception 'Alleen owners kunnen de Admin- en Mod-badge wijzigen.';
  end if;
  if p_role not in ('admin', 'moderator')
     or p_badge_label is null or char_length(btrim(p_badge_label)) not between 1 and 16
     or p_badge_color is null or p_badge_color !~ '^#[0-9A-Fa-f]{6}$'
     or p_badge_color_2 is null or p_badge_color_2 !~ '^#[0-9A-Fa-f]{6}$'
     or p_badge_effect is null or p_badge_effect not in ('solid', 'gradient', 'rainbow') then
    raise exception 'Controleer de badge-instellingen.';
  end if;
  insert into public.chat_staff_badge_settings (
    role, badge_label, badge_color, badge_color_2, badge_effect, updated_at
  ) values (
    p_role, btrim(p_badge_label), lower(p_badge_color), lower(p_badge_color_2), p_badge_effect, now()
  )
  on conflict (role) do update
    set badge_label = excluded.badge_label,
        badge_color = excluded.badge_color,
        badge_color_2 = excluded.badge_color_2,
        badge_effect = excluded.badge_effect,
        updated_at = excluded.updated_at;
end;
$$;

revoke all on function public.chat_staff_badge_get() from public, anon;
revoke all on function public.chat_staff_badge_save(text, text, text, text, text) from public, anon;
grant execute on function public.chat_staff_badge_get() to authenticated;
grant execute on function public.chat_staff_badge_save(text, text, text, text, text) to authenticated;

-- 3. De berichtenlijsten gebruiken de vaste ADMIN/MOD-badge. Pas de bestaande functies in de database
--    automatisch aan zodat ze de instellingen hierboven gebruiken. Zo hoeven we geen kopie van die
--    grote functies mee te leveren die ouder kan zijn dan wat er live staat.
do $$
declare
  fn record;
  def text;
  patched int := 0;
  admin_sel text := 'coalesce((select s.badge_label from public.chat_staff_badge_settings s where s.role = ''admin''), ''ADMIN''), coalesce((select s.badge_color from public.chat_staff_badge_settings s where s.role = ''admin''), ''#344256'')';
  mod_sel text := 'coalesce((select s.badge_label from public.chat_staff_badge_settings s where s.role = ''moderator''), ''MOD''), coalesce((select s.badge_color from public.chat_staff_badge_settings s where s.role = ''moderator''), ''#267454'')';
  admin_sel4 text;
  mod_sel4 text;
begin
  admin_sel4 := admin_sel
    || ', coalesce((select s.badge_color_2 from public.chat_staff_badge_settings s where s.role = ''admin''), ''#344256'')'
    || ', coalesce((select s.badge_effect from public.chat_staff_badge_settings s where s.role = ''admin''), ''solid'')';
  mod_sel4 := mod_sel
    || ', coalesce((select s.badge_color_2 from public.chat_staff_badge_settings s where s.role = ''moderator''), ''#267454'')'
    || ', coalesce((select s.badge_effect from public.chat_staff_badge_settings s where s.role = ''moderator''), ''solid'')';

  for fn in
    select p.oid
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.prokind = 'f'
      and p.prosrc like '%''ADMIN''%#344256%'
  loop
    def := pg_get_functiondef(fn.oid);
    -- variant met kleur 2 en effect
    def := regexp_replace(def, '''ADMIN'',\s*''#344256'',\s*''#344256'',\s*''solid''', admin_sel4, 'g');
    def := regexp_replace(def, '''MOD'',\s*''#267454'',\s*''#267454'',\s*''solid''', mod_sel4, 'g');
    -- variant met alleen kleur
    def := regexp_replace(def, '''ADMIN'',\s*''#344256''', admin_sel, 'g');
    def := regexp_replace(def, '''MOD'',\s*''#267454''', mod_sel, 'g');
    execute def;
    patched := patched + 1;
  end loop;
  raise notice 'Aangepaste berichtenfuncties: %', patched;

  -- Het profiel toont de badges ook (sleutels admin_badge en moderator_badge).
  for fn in
    select p.oid
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.prokind = 'f'
      and p.prosrc like '%''owner_badge'', (%'
      and p.prosrc not like '%''admin_badge''%'
  loop
    def := pg_get_functiondef(fn.oid);
    def := replace(
      def,
      '''owner_badge'', (',
      '''admin_badge'', (select jsonb_build_object(''badge_label'', s.badge_label, ''badge_color'', s.badge_color, ''badge_color_2'', s.badge_color_2, ''badge_effect'', s.badge_effect) from public.chat_staff_badge_settings s where s.role = ''admin''), '
      || '''moderator_badge'', (select jsonb_build_object(''badge_label'', s.badge_label, ''badge_color'', s.badge_color, ''badge_color_2'', s.badge_color_2, ''badge_effect'', s.badge_effect) from public.chat_staff_badge_settings s where s.role = ''moderator''), '
      || '''owner_badge'', ('
    );
    execute def;
  end loop;
end;
$$;

notify pgrst, 'reload schema';

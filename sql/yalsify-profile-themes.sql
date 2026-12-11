create table if not exists public.yalsify_profile_themes (
  id text primary key check (id ~ '^[a-z0-9-]{1,80}$'),
  name text not null check (char_length(btrim(name)) between 1 and 32 and name !~ '[[:cntrl:]]'),
  navigation text not null check (navigation ~ '^#[0-9a-fA-F]{6}$'),
  background text not null check (background ~ '^#[0-9a-fA-F]{6}$'),
  font text not null check (font in ('system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace')),
  is_visible boolean not null default true,
  sort_order integer not null default 100,
  created_at timestamptz not null default now()
);

alter table public.yalsify_profile_themes enable row level security;
revoke all on public.yalsify_profile_themes from public, anon, authenticated;

alter table public.chat_moderation_logs
  drop constraint if exists chat_moderation_logs_action_check;
alter table public.chat_moderation_logs
  add constraint chat_moderation_logs_action_check
  check (action in ('ban', 'unban', 'mute', 'unmute', 'delete', 'edit', 'theme_create'));

insert into public.yalsify_profile_themes (id, name, navigation, background, font, sort_order)
values
  ('smartschool', 'Smartschool', '#ff520e', '#f6f7f8', 'system', 1),
  ('ocean', 'Oceaan', '#1677a8', '#eef6f9', 'system', 2),
  ('forest', 'Rustig bos', '#39724b', '#f0f5f0', 'verdana', 3),
  ('beach', 'Rustig strand', '#2d7b86', '#edf7f5', 'trebuchet', 4),
  ('neon', 'Neon', '#ff2bd6', '#100a24', 'trebuchet', 5),
  ('lavender', 'Lavendel', '#7562a8', '#f5f2fa', 'arial', 6),
  ('rose', 'Roos', '#b9516b', '#fbf1f3', 'georgia', 7),
  ('slate', 'Leisteen', '#465466', '#f1f3f5', 'system', 8),
  ('mint', 'Mint', '#267768', '#edf8f4', 'system', 9),
  ('sky', 'Hemelsblauw', '#37689a', '#eef5fc', 'arial', 10),
  ('sunset', 'Zonsondergang', '#a94b36', '#fff2eb', 'georgia', 11),
  ('butter', 'Vanille', '#80651a', '#fff9e7', 'system', 12),
  ('plum', 'Pruim', '#704d70', '#f7f0f7', 'georgia', 13),
  ('coral', 'Koraal', '#b94c58', '#fff0f1', 'arial', 14),
  ('graphite', 'Grafiet', '#3f4b57', '#f0f2f4', 'system', 15),
  ('lagoon', 'Lagune', '#176d78', '#edf7f8', 'verdana', 16),
  ('peach', 'Perzik', '#ad6335', '#fff4ea', 'trebuchet', 17)
on conflict (id) do update set
  name = excluded.name,
  navigation = excluded.navigation,
  background = excluded.background,
  font = excluded.font,
  sort_order = excluded.sort_order;

create or replace function public.yalsify_profile_themes_get()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'id', id,
        'name', name,
        'navigation', navigation,
        'background', background,
        'font', font
      ) order by sort_order, name
    ),
    '[]'::jsonb
  )
  from public.yalsify_profile_themes
  where is_visible;
$$;

create or replace function public.yalsify_community_icons_get()
returns table (name text, object_path text)
language sql
stable
security definer
set search_path = ''
as $$
  select emoji.name, emoji.object_path
  from public.chat_custom_emojis as emoji
  order by lower(emoji.name);
$$;

revoke all on function public.yalsify_community_icons_get() from public, anon, authenticated;
grant execute on function public.yalsify_community_icons_get() to anon, authenticated;

create or replace function public.yalsify_profile_themes_owner_list()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen owners kunnen thema’s beheren.';
  end if;

  return (
    select coalesce(
      jsonb_agg(
        jsonb_build_object(
          'id', id,
          'name', name,
          'navigation', navigation,
          'background', background,
          'font', font,
          'is_visible', is_visible
        ) order by sort_order, name
      ),
      '[]'::jsonb
    )
    from public.yalsify_profile_themes
  );
end;
$$;

create or replace function public.yalsify_profile_themes_owner_save(
  p_id text,
  p_name text,
  p_navigation text,
  p_background text,
  p_font text,
  p_is_visible boolean
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_name text := btrim(regexp_replace(coalesce(p_name, ''), '[[:space:]]+', ' ', 'g'));
  theme_id text := nullif(btrim(coalesce(p_id, '')), '');
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen owners kunnen thema’s beheren.';
  end if;
  if char_length(normalized_name) not between 1 and 32 or normalized_name ~ '[[:cntrl:]]' then
    raise exception 'De themanaam moet 1 tot 32 geldige tekens bevatten.';
  end if;
  if coalesce(p_navigation, '') !~ '^#[0-9a-fA-F]{6}$'
     or coalesce(p_background, '') !~ '^#[0-9a-fA-F]{6}$' then
    raise exception 'Kies geldige kleuren voor het thema.';
  end if;
  if p_font not in ('system', 'arial', 'georgia', 'verdana', 'trebuchet', 'times', 'monospace') then
    raise exception 'Kies een geldig lettertype.';
  end if;

  if theme_id is null then
    theme_id := 'theme-' || replace(gen_random_uuid()::text, '-', '');
    insert into public.yalsify_profile_themes (id, name, navigation, background, font, is_visible)
    values (theme_id, normalized_name, p_navigation, p_background, p_font, coalesce(p_is_visible, true));
    insert into public.chat_moderation_logs (
      action, actor_user_id, target_nickname, message_content
    )
    values (
      'theme_create', auth.uid(), normalized_name,
      format('Nieuw profielthema aangemaakt: %s.', normalized_name)
    );
    insert into public.chat_messages (room, nickname, content, user_id)
    values (
      'algemeen', '⚙️ Systeembot',
      format('🎨 Nieuw profielthema aangemaakt: %s.', normalized_name), null
    );
  else
    update public.yalsify_profile_themes
    set name = normalized_name,
        navigation = p_navigation,
        background = p_background,
        font = p_font,
        is_visible = coalesce(p_is_visible, true)
    where id = theme_id;
    if not found then
      raise exception 'Dit thema bestaat niet meer.';
    end if;
  end if;

  return jsonb_build_object('id', theme_id);
end;
$$;

create or replace function public.yalsify_profile_themes_owner_delete(p_id text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen owners kunnen thema’s verwijderen.';
  end if;
  delete from public.yalsify_profile_themes where id = p_id;
  if not found then
    raise exception 'Dit thema bestaat niet meer.';
  end if;
  return true;
end;
$$;

revoke all on function public.yalsify_profile_themes_get() from public, anon, authenticated;
revoke all on function public.yalsify_profile_themes_owner_list() from public, anon, authenticated;
revoke all on function public.yalsify_profile_themes_owner_save(text, text, text, text, text, boolean) from public, anon, authenticated;
revoke all on function public.yalsify_profile_themes_owner_delete(text) from public, anon, authenticated;
grant execute on function public.yalsify_profile_themes_get() to anon, authenticated;
grant execute on function public.yalsify_profile_themes_owner_list() to authenticated;
grant execute on function public.yalsify_profile_themes_owner_save(text, text, text, text, text, boolean) to authenticated;
grant execute on function public.yalsify_profile_themes_owner_delete(text) to authenticated;
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  room text not null check (char_length(btrim(room)) between 1 and 40),
  nickname text not null check (char_length(btrim(nickname)) between 1 and 24),
  content text not null check (char_length(btrim(content)) between 1 and 1000),
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.chat_messages
  alter column user_id drop not null;

alter table public.chat_messages
  add column if not exists reply_to_message_id uuid references public.chat_messages(id) on delete set null;

create index if not exists chat_messages_room_created_at_idx
  on public.chat_messages (room, created_at desc);

create table if not exists public.chat_message_reactions (
  message_id uuid not null references public.chat_messages(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  emoji text not null check (char_length(emoji) between 1 and 16),
  created_at timestamptz not null default now(),
  primary key (message_id, user_id, emoji)
);

create index if not exists chat_message_reactions_message_idx
  on public.chat_message_reactions (message_id, emoji);

alter table public.chat_message_reactions enable row level security;
revoke all on public.chat_message_reactions from public, anon, authenticated;

create table if not exists public.chat_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_owners (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_moderators (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (char_length(btrim(nickname)) between 1 and 24),
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_bot_profiles (
  bot_key text primary key check (bot_key in ('system', 'counting')),
  nickname text not null check (char_length(btrim(nickname)) between 1 and 24),
  avatar_path text,
  banner_path text,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

insert into public.chat_bot_profiles (bot_key, nickname)
values ('system', '⚙️ Systeembot'), ('counting', 'Counting Bot')
on conflict (bot_key) do nothing;

alter table public.chat_bot_profiles enable row level security;
revoke all on public.chat_bot_profiles from public, anon, authenticated;

alter table public.chat_profiles
  add column if not exists status text not null default '',
  add column if not exists bio text not null default '',
  add column if not exists profile_color text not null default '#315fbd',
  add column if not exists profile_background_color text not null default '#ffffff',
  add column if not exists font_family text not null default 'system';

create table if not exists public.chat_name_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  can_change_name boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_profile_permissions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  can_set_status boolean not null default true,
  can_set_avatar boolean not null default true,
  updated_at timestamptz not null default now()
);
alter table public.chat_profile_permissions enable row level security;
revoke all on public.chat_profile_permissions from public, anon, authenticated;
drop policy if exists "Users can read their own chat profile permissions" on public.chat_profile_permissions;
create policy "Users can read their own chat profile permissions"
  on public.chat_profile_permissions for select to authenticated
  using (user_id = auth.uid());
grant select on public.chat_profile_permissions to authenticated;

create unique index if not exists chat_profiles_nickname_unique_idx
  on public.chat_profiles (lower(nickname));

create table if not exists public.chat_badge_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  hide_badge boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.chat_bans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  banned_by uuid not null references auth.users(id),
  created_at timestamptz not null default now()
);

create table if not exists public.chat_mutes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  muted_by uuid not null references auth.users(id),
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_moderation_logs (
  id bigint generated always as identity primary key,
  action text not null check (action in ('ban', 'unban', 'mute', 'unmute', 'delete', 'edit', 'theme_create')),
  actor_user_id uuid references auth.users(id) on delete set null,
  target_user_id uuid references auth.users(id) on delete set null,
  target_nickname text not null,
  message_content text,
  previous_message_content text,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_blocked_words (
  word text primary key check (char_length(word) between 1 and 80)
);

create table if not exists public.chat_unblocked_words (
  word text primary key check (char_length(word) between 1 and 80),
  unblocked_at timestamptz not null default now()
);

create table if not exists public.chat_name_approvals (
  user_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null check (char_length(btrim(nickname)) between 1 and 24),
  approved_at timestamptz not null default now(),
  primary key (user_id, nickname)
);
create unique index if not exists chat_name_approvals_user_name_idx
  on public.chat_name_approvals (user_id, lower(nickname));

create table if not exists public.chat_blocked_word_attempts (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  nickname text not null,
  room text not null check (room in ('algemeen', 'mod')),
  matched_word text not null,
  attempt_type text not null default 'message' check (attempt_type in ('message', 'name')),
  created_at timestamptz not null default now()
);

alter table public.chat_blocked_word_attempts
  add column if not exists attempt_type text not null default 'message';

insert into public.chat_blocked_words (word)
values
  ('nigga'),
  ('fuck'),
  ('kut'),
  ('neger'),
  ('homo'),
  ('fucking'),
  ('bitch'),
  ('slet'),
  ('hoer'),
  ('trut'),
  ('sex'),
  ('porno'),
  ('pornhub'),
  ('arsehole'),
  ('asshole'),
  ('bastard'),
  ('bullshit'),
  ('crap'),
  ('cunt'),
  ('dick'),
  ('dickhead'),
  ('godver'),
  ('godverdomme'),
  ('idioot'),
  ('kanker'),
  ('klote'),
  ('klootzak'),
  ('motherfucker'),
  ('motherfucking'),
  ('shit'),
  ('shithead'),
  ('shitty'),
  ('sukkel'),
  ('tering'),
  ('tyfus'),
  ('twat'),
  ('ass'),
  ('arse'),
  ('asshat'),
  ('assclown'),
  ('assface'),
  ('asswipe'),
  ('dumbass'),
  ('jackass'),
  ('smartass'),
  ('piss'),
  ('pissed'),
  ('pisshead'),
  ('pissy'),
  ('pisspot'),
  ('twatwaffle'),
  ('wank'),
  ('wanker'),
  ('wanking'),
  ('tosser'),
  ('bollock'),
  ('bollocks'),
  ('bollocking'),
  ('bugger'),
  ('buggered'),
  ('buggering'),
  ('damn'),
  ('dammit'),
  ('goddamn'),
  ('hell'),
  ('crappy'),
  ('craphead'),
  ('shite'),
  ('shiteater'),
  ('shitbag'),
  ('shitbrain'),
  ('shitface'),
  ('shitfaced'),
  ('shithole'),
  ('shitshow'),
  ('shitstorm'),
  ('shitstain'),
  ('shitwit'),
  ('shitter'),
  ('shitting'),
  ('jackshit'),
  ('dipshit'),
  ('horseshit'),
  ('batshit'),
  ('turd'),
  ('turds'),
  ('turdball'),
  ('turdbrain'),
  ('turdface'),
  ('douche'),
  ('douchebag'),
  ('douchey'),
  ('scumbag'),
  ('dickwad'),
  ('dickweed'),
  ('cock'),
  ('cocks'),
  ('cockhead'),
  ('cockface'),
  ('prick'),
  ('pricks'),
  ('prickhead'),
  ('knob'),
  ('knobhead'),
  ('bellend'),
  ('prat'),
  ('git'),
  ('muppet'),
  ('numpty'),
  ('nincompoop'),
  ('moron'),
  ('idiot'),
  ('imbecile'),
  ('dumb'),
  ('stupid'),
  ('loser'),
  ('creep'),
  ('jerk'),
  ('jerkoff'),
  ('jackoff'),
  ('wimp'),
  ('bloody'),
  ('bitchass'),
  ('arsewipe'),
  ('arseface'),
  ('shitfucker'),
  ('fuckwit'),
  ('fuckface'),
  ('fuckhead'),
  ('fucker'),
  ('fuckers'),
  ('fucked'),
  ('fucks'),
  ('fuckup'),
  ('fuckups'),
  ('fuckboy'),
  ('clusterfuck'),
  ('mindfuck'),
  ('fuckwad'),
  ('fuckstick'),
  ('fucknugget'),
  ('fuckery'),
  ('cocksucker'),
  ('slut'),
  ('whore'),
  ('hooker'),
  ('skank'),
  ('slag'),
  ('hussy'),
  ('bimbo'),
  ('dildo'),
  ('dildos'),
  ('masturbate'),
  ('masturbating'),
  ('masturbation'),
  ('orgasm'),
  ('orgasms'),
  ('blowjob'),
  ('blowjobs'),
  ('handjob'),
  ('handjobs'),
  ('pornographic'),
  ('pornography'),
  ('kont'),
  ('kontkop'),
  ('kontzak'),
  ('lul'),
  ('lullo'),
  ('lulhannes'),
  ('piemel'),
  ('pik'),
  ('pikken'),
  ('klojo'),
  ('klere'),
  ('klerezooi'),
  ('klerewijf'),
  ('kutwijf'),
  ('kutkop'),
  ('kutzooi'),
  ('kuttwijf'),
  ('kutvent'),
  ('kutlul'),
  ('rotzak'),
  ('rotwijf'),
  ('rotzooi'),
  ('rotkop'),
  ('rotvent'),
  ('eikel'),
  ('eikels'),
  ('flapdrol'),
  ('drol'),
  ('drollen'),
  ('poepkop'),
  ('pisbak'),
  ('zeik'),
  ('zeiken'),
  ('zeikerd'),
  ('zeikstraal'),
  ('zeikwijf'),
  ('zeikvent'),
  ('schijt'),
  ('schijten'),
  ('schijtluis'),
  ('schijtzooi'),
  ('stront'),
  ('strontkop'),
  ('strontzak'),
  ('strontwijf'),
  ('graftak'),
  ('verdomme'),
  ('nondedju'),
  ('nondedjeu'),
  ('miljaar'),
  ('godmiljaar'),
  ('kak'),
  ('kakker'),
  ('kakken'),
  ('kakwijf'),
  ('kloten'),
  ('klotewijf'),
  ('mafkees'),
  ('etterbak'),
  ('etter'),
  ('lulkoek'),
  ('onnozelaar'),
  ('smeerlap'),
  ('prutser'),
  ('stomkop'),
  ('stommerik'),
  ('klootviool'),
  ('snotneus'),
  ('rotjoch')
on conflict (word) do nothing;

create index if not exists chat_moderation_logs_created_at_idx
  on public.chat_moderation_logs (created_at desc);
create index if not exists chat_blocked_word_attempts_created_at_idx
  on public.chat_blocked_word_attempts (created_at desc);

insert into public.chat_moderation_logs (
  action, actor_user_id, target_user_id, target_nickname, created_at
)
select
  'ban',
  b.banned_by,
  b.user_id,
  coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = b.user_id),
    (select m.nickname from public.chat_messages m where m.user_id = b.user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ),
  b.created_at
from public.chat_bans b
where not exists (
  select 1
  from public.chat_moderation_logs l
  where l.action = 'ban'
    and l.target_user_id = b.user_id
    and l.created_at >= b.created_at
);

alter table public.chat_messages enable row level security;
alter table public.chat_admins enable row level security;
alter table public.chat_owners enable row level security;
alter table public.chat_moderators enable row level security;
alter table public.chat_profiles enable row level security;
alter table public.chat_name_settings enable row level security;
alter table public.chat_badge_preferences enable row level security;
alter table public.chat_bans enable row level security;
alter table public.chat_mutes enable row level security;
alter table public.chat_moderation_logs enable row level security;
alter table public.chat_blocked_words enable row level security;
alter table public.chat_unblocked_words enable row level security;
alter table public.chat_name_approvals enable row level security;
alter table public.chat_blocked_word_attempts enable row level security;

create or replace function public.chat_is_banned()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.chat_bans
    where user_id = (select auth.uid())
  );
$$;
revoke all on function public.chat_is_banned() from public, anon;

drop policy if exists "Signed-in chat users can read messages" on public.chat_messages;
drop policy if exists "Google users can read messages" on public.chat_messages;
drop policy if exists "Anyone can read messages" on public.chat_messages;
drop policy if exists "Authenticated users can read messages" on public.chat_messages;
create policy "Authenticated users can read messages"
  on public.chat_messages for select to authenticated
  using (auth.uid() is not null and not public.chat_is_banned() and room = 'algemeen');

revoke all on public.chat_messages from public, anon;
revoke all on public.chat_admins, public.chat_owners, public.chat_moderators, public.chat_profiles, public.chat_name_settings, public.chat_name_approvals, public.chat_badge_preferences, public.chat_bans, public.chat_mutes, public.chat_moderation_logs, public.chat_blocked_words, public.chat_unblocked_words, public.chat_blocked_word_attempts from public, anon, authenticated;
grant select, insert on public.chat_messages to authenticated;

create or replace function public.chat_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.chat_admins
    where user_id = (select auth.uid())
  );
$$;

create or replace function public.chat_is_moderator()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.chat_is_admin() or exists (
    select 1
    from public.chat_moderators
    where user_id = (select auth.uid())
  );
$$;

drop policy if exists "Chat users can send messages as themselves" on public.chat_messages;
drop policy if exists "Anyone can send messages" on public.chat_messages;
drop policy if exists "Authenticated users can send messages" on public.chat_messages;
create policy "Authenticated users can send messages"
  on public.chat_messages for insert to authenticated
  with check (
    user_id = auth.uid()
    and not public.chat_is_banned()
    and (room = 'algemeen' or (room = 'mod' and public.chat_is_moderator()))
  );

alter table public.chat_messages
  add column if not exists pinned_at timestamptz,
  add column if not exists pinned_by uuid references auth.users(id) on delete set null,
  add column if not exists edited_at timestamptz;

create or replace function public.chat_list_bot_profiles()
returns table (
  bot_key text,
  nickname text,
  avatar_path text,
  banner_path text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() or not exists (
    select 1 from public.chat_owners o where o.user_id = auth.uid()
  ) then
    raise exception 'Alleen de owner kan botprofielen beheren.';
  end if;
  return query
    select p.bot_key, p.nickname, p.avatar_path, p.banner_path
    from public.chat_bot_profiles p
    order by p.bot_key;
end;
$$;

create or replace function public.chat_get_bot_profile(p_bot_key text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  profile_data jsonb;
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om chatprofielen te bekijken.';
  end if;
  if p_bot_key not in ('system', 'counting') then
    raise exception 'Dit botprofiel bestaat niet.';
  end if;
  select jsonb_build_object(
    'bot_key', p.bot_key,
    'nickname', p.nickname,
    'avatar_path', p.avatar_path,
    'banner_path', p.banner_path
  ) into profile_data
  from public.chat_bot_profiles p
  where p.bot_key = p_bot_key;
  if profile_data is null then raise exception 'Dit botprofiel bestaat niet.'; end if;
  return profile_data;
end;
$$;

create or replace function public.chat_save_bot_profile(
  p_bot_key text,
  p_nickname text,
  p_avatar_path text,
  p_banner_path text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  previous_profile public.chat_bot_profiles%rowtype;
begin
  if auth.uid() is null or public.chat_is_banned() or not exists (
    select 1 from public.chat_owners o where o.user_id = auth.uid()
  ) then
    raise exception 'Alleen de owner kan botprofielen beheren.';
  end if;
  if p_bot_key not in ('system', 'counting') then
    raise exception 'Dit botprofiel bestaat niet.';
  end if;
  if p_nickname is null or char_length(btrim(p_nickname)) not between 1 and 24 then
    raise exception 'Een botnaam moet 1 tot 24 tekens lang zijn.';
  end if;
  if p_avatar_path is not null and p_avatar_path !~
     ('^' || auth.uid()::text || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$') then
    raise exception 'Ongeldig botprofiel of profielfotopad.';
  end if;
  if p_banner_path is not null and p_banner_path !~
     ('^' || auth.uid()::text || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$') then
    raise exception 'Ongeldig botprofiel of bannerpad.';
  end if;
  select p.* into previous_profile
  from public.chat_bot_profiles p
  where p.bot_key = p_bot_key
  for update;
  if not found then raise exception 'Dit botprofiel bestaat niet.'; end if;
  update public.chat_bot_profiles
  set nickname = btrim(p_nickname),
      avatar_path = p_avatar_path,
      banner_path = p_banner_path,
      updated_at = now(),
      updated_by = auth.uid()
  where bot_key = p_bot_key;
  return jsonb_build_object(
    'previous_avatar_path', previous_profile.avatar_path,
    'previous_banner_path', previous_profile.banner_path
  );
end;
$$;

revoke all on function public.chat_list_bot_profiles() from public, anon;
revoke all on function public.chat_get_bot_profile(text) from public, anon;
revoke all on function public.chat_save_bot_profile(text, text, text, text) from public, anon;
grant execute on function public.chat_list_bot_profiles() to authenticated;
grant execute on function public.chat_get_bot_profile(text) to authenticated;
grant execute on function public.chat_save_bot_profile(text, text, text, text) to authenticated;

drop function if exists public.chat_list_messages(text);
create function public.chat_list_messages(p_room text)
returns table (
  id uuid,
  room text,
  nickname text,
  content text,
  created_at timestamptz,
  user_id uuid,
  is_admin boolean,
  is_moderator boolean,
  is_owner boolean,
  is_badge_hidden boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Log in om de chat te gebruiken.';
  end if;
  if public.chat_is_banned() then
    raise exception 'Dit account is geblokkeerd voor de chat.';
  end if;
  if p_room is distinct from 'algemeen' then
    raise exception 'De chat gebruikt de ruimte algemeen.';
  end if;
  return query
    select m.id,
           m.room,
           m.nickname,
           m.content,
           m.created_at,
           m.user_id,
           not coalesce(bp.hide_badge, false) and exists (
             select 1 from public.chat_admins a where a.user_id = m.user_id
           ) as is_admin,
           not coalesce(bp.hide_badge, false) and exists (
             select 1 from public.chat_moderators r where r.user_id = m.user_id
           ) as is_moderator,
           not coalesce(bp.hide_badge, false) and exists (
             select 1 from public.chat_owners o where o.user_id = m.user_id
           ) as is_owner,
           coalesce(bp.hide_badge, false) as is_badge_hidden
    from public.chat_messages m
    left join public.chat_badge_preferences bp on bp.user_id = m.user_id
    where m.room = 'algemeen'
    order by m.created_at desc
    limit 100;
end;
$$;

create or replace function public.chat_send_message(p_room text, p_nickname text, p_content text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  new_message_id uuid;
begin
  if current_user_id is null then
    raise exception 'Log in om te chatten.';
  end if;
  if p_room is distinct from 'algemeen' then
    raise exception 'De chat gebruikt de ruimte algemeen.';
  end if;
  if p_nickname is null or char_length(btrim(p_nickname)) not between 1 and 24 then
    raise exception 'Je naam moet 1 tot 24 tekens lang zijn.';
  end if;
  if p_content is null or char_length(btrim(p_content)) not between 1 and 1000 then
    raise exception 'Een bericht moet 1 tot 1000 tekens lang zijn.';
  end if;
  if btrim(p_content) ~* '(^|[^[:alnum:]_@.-])((https?://|www[.])[^[:space:]]+|[[:alnum:]][[:alnum:].-]*[.][[:alpha:]]{2,}([/:?#][^[:space:]]*)?|[0-9]{1,3}([.][0-9]{1,3}){3}(:[0-9]{1,5})?(/[^[:space:]]*)?)' then
    raise exception 'Links delen is niet toegestaan in de chat.';
  end if;
  if exists (select 1 from public.chat_bans b where b.user_id = current_user_id) then
    raise exception 'Je account is geblokkeerd voor de chat.';
  end if;
  delete from public.chat_mutes m
  where m.user_id = current_user_id and m.expires_at <= now();
  if exists (select 1 from public.chat_mutes m where m.user_id = current_user_id) then
    raise exception 'Je account is tijdelijk gedempt in de chat.';
  end if;
  if lower(btrim(p_nickname)) = 'victorini' and not public.chat_is_admin() then
    raise exception 'Deze naam is gereserveerd voor de eigenaar.';
  end if;

  begin
    insert into public.chat_profiles (user_id, nickname, updated_at)
    values (current_user_id, btrim(p_nickname), now())
    on conflict (user_id) do update
      set nickname = excluded.nickname, updated_at = excluded.updated_at;
  exception when unique_violation then
    raise exception 'Deze naam is al in gebruik.';
  end;

  insert into public.chat_messages (room, nickname, content, user_id)
  values (btrim(p_room), btrim(p_nickname), btrim(p_content), current_user_id)
  returning id into new_message_id;
  return new_message_id;
end;
$$;

create or replace function public.chat_ban_user(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_nickname text;
  affected_rows integer;
begin
  if not public.chat_is_admin() then
    raise exception 'Alleen de chatbeheerder kan gebruikers bannen.';
  end if;
  if p_user_id is null then
    raise exception 'De chatgebruiker kon niet worden bepaald.';
  end if;
  if p_user_id = auth.uid() then
    raise exception 'Je kunt je eigen account niet bannen.';
  end if;
  if exists (select 1 from public.chat_admins a where a.user_id = p_user_id) then
    raise exception 'Een beheeraccount kan niet worden geband.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  insert into public.chat_bans (user_id, banned_by)
  values (p_user_id, auth.uid())
  on conflict (user_id) do nothing;
  get diagnostics affected_rows = row_count;
  if affected_rows > 0 then
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('ban', auth.uid(), p_user_id, target_nickname);
  end if;
end;
$$;

create or replace function public.chat_unban_user(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_nickname text;
  affected_rows integer;
begin
  if not public.chat_is_admin() then
    raise exception 'Alleen de chatbeheerder kan een ban opheffen.';
  end if;
  if p_user_id is null then
    raise exception 'De chatgebruiker kon niet worden bepaald.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  delete from public.chat_bans where user_id = p_user_id;
  get diagnostics affected_rows = row_count;
  if affected_rows > 0 then
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('unban', auth.uid(), p_user_id, target_nickname);
  end if;
end;
$$;

create or replace function public.chat_mute_user(p_user_id uuid, p_minutes integer)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_nickname text;
begin
  if not public.chat_is_moderator() then
    raise exception 'Alleen een moderator of beheerder kan gebruikers dempen.';
  end if;
  if p_user_id is null then
    raise exception 'De chatgebruiker kon niet worden bepaald.';
  end if;
  if p_user_id = auth.uid() or exists (
    select 1 from public.chat_admins a where a.user_id = p_user_id
  ) then
    raise exception 'Een beheeraccount kan niet worden gedempt.';
  end if;
  if p_minutes is null or p_minutes not between 1 and 10080 then
    raise exception 'Een demping moet 1 minuut tot 7 dagen duren.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  insert into public.chat_mutes (user_id, muted_by, expires_at)
  values (p_user_id, auth.uid(), now() + make_interval(mins => p_minutes))
  on conflict (user_id) do update
    set muted_by = excluded.muted_by,
        expires_at = excluded.expires_at,
        created_at = now();
  insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
  values ('mute', auth.uid(), p_user_id, target_nickname);
end;
$$;

create or replace function public.chat_delete_message(p_message_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  deleted_message public.chat_messages%rowtype;
begin
  if not public.chat_is_moderator() then
    raise exception 'Alleen een moderator of beheerder kan berichten verwijderen.';
  end if;
  delete from public.chat_messages where id = p_message_id returning * into deleted_message;
  if not found then
    raise exception 'Dit bericht bestaat niet meer.';
  end if;
  insert into public.chat_moderation_logs (
    action, actor_user_id, target_user_id, target_nickname, message_content
  )
  values (
    'delete', auth.uid(), deleted_message.user_id, deleted_message.nickname, deleted_message.content
  );
end;
$$;

drop function if exists public.chat_list_moderation_logs();
create function public.chat_list_moderation_logs()
returns table (
  id bigint,
  action text,
  actor_user_id uuid,
  target_user_id uuid,
  target_nickname text,
  message_content text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_moderator() then
    raise exception 'Alleen admins en mods kunnen de moderatielogs bekijken.';
  end if;
  return query
    select l.id, l.action, l.actor_user_id, l.target_user_id,
           l.target_nickname, l.message_content, l.created_at
    from public.chat_moderation_logs l
    order by l.created_at desc
    limit 200;
end;
$$;

create or replace function public.chat_list_bans()
returns table (user_id uuid, nickname text, created_at timestamptz)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_admin() then
    raise exception 'Alleen de chatbeheerder kan gebande gebruikers bekijken.';
  end if;
  return query
    select b.user_id,
           coalesce(p.nickname, 'Onbekende gebruiker'),
           b.created_at
    from public.chat_bans b
    left join public.chat_profiles p on p.user_id = b.user_id
    order by b.created_at desc;
end;
$$;

revoke all on function public.chat_is_admin() from public, anon;
revoke all on function public.chat_is_moderator() from public, anon;
revoke all on function public.chat_is_banned() from public, anon;
revoke all on function public.chat_list_messages(text) from public, anon;
revoke all on function public.chat_send_message(text, text, text) from public, anon;
revoke all on function public.chat_ban_user(uuid) from public, anon;
revoke all on function public.chat_unban_user(uuid) from public, anon;
revoke all on function public.chat_mute_user(uuid, integer) from public, anon;
revoke all on function public.chat_delete_message(uuid) from public, anon;
revoke all on function public.chat_list_bans() from public, anon;
revoke all on function public.chat_list_moderation_logs() from public, anon;
grant execute on function public.chat_is_admin() to authenticated;
grant execute on function public.chat_is_moderator() to authenticated;
grant execute on function public.chat_is_banned() to authenticated;
grant execute on function public.chat_list_messages(text) to authenticated;
grant execute on function public.chat_send_message(text, text, text) to authenticated;
grant execute on function public.chat_ban_user(uuid) to authenticated;
grant execute on function public.chat_unban_user(uuid) to authenticated;
grant execute on function public.chat_mute_user(uuid, integer) to authenticated;
grant execute on function public.chat_delete_message(uuid) to authenticated;
grant execute on function public.chat_list_bans() to authenticated;
grant execute on function public.chat_list_moderation_logs() to authenticated;

create or replace function public.chat_is_owner()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.chat_owners o where o.user_id = (select auth.uid())
  );
$$;

create or replace function public.chat_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.chat_is_owner() or exists (
    select 1 from public.chat_admins
    where user_id = (select auth.uid())
  );
$$;

create or replace function public.chat_is_moderator()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.chat_is_admin() or exists (
    select 1 from public.chat_moderators
    where user_id = (select auth.uid())
  );
$$;

create or replace function public.chat_list_messages(p_room text)
returns table (
  id uuid,
  room text,
  nickname text,
  content text,
  created_at timestamptz,
  user_id uuid,
  is_admin boolean,
  is_moderator boolean,
  is_owner boolean,
  is_badge_hidden boolean
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Log in om de chat te gebruiken.';
  end if;
  if public.chat_is_banned() then
    raise exception 'Dit account is geblokkeerd voor de chat.';
  end if;
  if p_room = 'algemeen' then
    null;
  elsif p_room = 'mod' and public.chat_is_moderator() then
    null;
  else
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  return query
    select m.id,
           m.room,
           m.nickname,
           m.content,
           m.created_at,
           m.user_id,
           not coalesce(bp.hide_badge, false) and (exists (
             select 1 from public.chat_admins a where a.user_id = m.user_id
           ) or exists (
             select 1 from public.chat_owners o where o.user_id = m.user_id
           )) as is_admin,
           not coalesce(bp.hide_badge, false) and exists (
             select 1 from public.chat_moderators r where r.user_id = m.user_id
           ) as is_moderator,
           not coalesce(bp.hide_badge, false) and exists (
             select 1 from public.chat_owners o where o.user_id = m.user_id
           ) as is_owner,
           coalesce(bp.hide_badge, false) as is_badge_hidden
    from public.chat_messages m
    left join public.chat_badge_preferences bp on bp.user_id = m.user_id
    where m.room = p_room
    order by m.created_at desc
    limit 100;
end;
$$;

revoke all on function public.chat_list_messages(text) from public, anon;
grant execute on function public.chat_list_messages(text) to authenticated;

create or replace function public.chat_send_message(p_room text, p_nickname text, p_content text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  new_message_id uuid;
  blocked_word text;
  normalized_content text;
  normalized_word text;
  word_pattern text;
  word_position integer;
begin
  if current_user_id is null then
    raise exception 'Log in om te chatten.';
  end if;
  if p_room = 'algemeen' then
    null;
  elsif p_room = 'mod' and public.chat_is_moderator() then
    null;
  else
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  if p_nickname is null or char_length(btrim(p_nickname)) not between 1 and 24 then
    raise exception 'Je naam moet 1 tot 24 tekens lang zijn.';
  end if;
  if p_content is null or char_length(btrim(p_content)) not between 1 and 1000 then
    raise exception 'Een bericht moet 1 tot 1000 tekens lang zijn.';
  end if;
  if btrim(p_content) ~* '(^|[^[:alnum:]_@.-])((https?://|www[.])[^[:space:]]+|[[:alnum:]][[:alnum:].-]*[.][[:alpha:]]{2,}([/:?#][^[:space:]]*)?|[0-9]{1,3}([.][0-9]{1,3}){3}(:[0-9]{1,5})?(/[^[:space:]]*)?)' then
    raise exception 'Links delen is niet toegestaan in de chat.';
  end if;
  if exists (select 1 from public.chat_bans b where b.user_id = current_user_id) then
    raise exception 'Je account is geblokkeerd voor de chat.';
  end if;
  delete from public.chat_mutes m
  where m.user_id = current_user_id and m.expires_at <= now();
  if exists (select 1 from public.chat_mutes m where m.user_id = current_user_id) then
    raise exception 'Je account is tijdelijk gedempt in de chat.';
  end if;
  normalized_content := regexp_replace(
    translate(lower(p_content), '013457@$!|', 'oieastasii'),
    '(.)\1+',
    '\1',
    'g'
  );
  for blocked_word in
    select w.word
    from public.chat_blocked_words w
    order by char_length(w.word) desc
  loop
    normalized_word := regexp_replace(
      translate(lower(blocked_word), '013457@$!|', 'oieastasii'),
      '(.)\1+',
      '\1',
      'g'
    );
    word_pattern := '';
    for word_position in 1..char_length(normalized_word) loop
      if word_position > 1 then
        word_pattern := word_pattern || '[^[:alnum:]]*';
      end if;
      word_pattern := word_pattern || substr(normalized_word, word_position, 1);
    end loop;
    if normalized_content ~* ('(^|[^[:alnum:]_])' || word_pattern || '([^[:alnum:]_]|$)') then
      exit;
    end if;
    blocked_word := null;
  end loop;
  if blocked_word is not null then
    insert into public.chat_blocked_word_attempts (user_id, nickname, room, matched_word)
    values (current_user_id, btrim(p_nickname), p_room, blocked_word);
    return null;
  end if;
  if lower(btrim(p_nickname)) = 'victorini' and not public.chat_is_admin() then
    raise exception 'Deze naam is gereserveerd voor de eigenaar.';
  end if;

  begin
    insert into public.chat_profiles (user_id, nickname, updated_at)
    values (current_user_id, btrim(p_nickname), now())
    on conflict (user_id) do update
      set nickname = excluded.nickname, updated_at = excluded.updated_at;
  exception when unique_violation then
    raise exception 'Deze naam is al in gebruik.';
  end;

  insert into public.chat_messages (room, nickname, content, user_id)
  values (btrim(p_room), btrim(p_nickname), btrim(p_content), current_user_id)
  returning id into new_message_id;
  return new_message_id;
end;
$$;

drop function if exists public.chat_list_blocked_word_attempts();

create function public.chat_list_blocked_word_attempts()
returns table (
  id bigint,
  nickname text,
  room text,
  matched_word text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_moderator() then
    raise exception 'Alleen moderators, admins en de owner kunnen woordfiltermeldingen bekijken.';
  end if;
  return query
    select a.id, a.nickname, a.room, a.matched_word, a.created_at
    from public.chat_blocked_word_attempts a
    order by a.created_at desc
    limit 50;
end;
$$;

drop function if exists public.chat_list_users();

create function public.chat_list_users()
returns table (
  user_id uuid,
  email text,
  nickname text,
  role text,
  is_banned boolean,
  can_change_name boolean,
  can_set_status boolean,
  can_set_avatar boolean,
  status text,
  bio text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_names') then
    raise exception 'Je hebt geen rechten om chatnamen te beheren.';
  end if;
  return query
    select u.id,
           u.email::text,
           coalesce(p.nickname, '—'),
           case
             when o.user_id is not null then 'owner'
             when a.user_id is not null then 'admin'
             when m.user_id is not null then 'moderator'
             else 'member'
           end,
           b.user_id is not null,
           coalesce(ns.can_change_name, true),
           coalesce(pp.can_set_status, true),
           coalesce(pp.can_set_avatar, true),
           coalesce(p.status, ''),
           coalesce(p.bio, '')
    from auth.users u
    left join public.chat_profiles p on p.user_id = u.id
    left join public.chat_name_settings ns on ns.user_id = u.id
    left join public.chat_profile_permissions pp on pp.user_id = u.id
    left join public.chat_owners o on o.user_id = u.id
    left join public.chat_admins a on a.user_id = u.id
    left join public.chat_moderators m on m.user_id = u.id
    left join public.chat_bans b on b.user_id = u.id
    order by lower(coalesce(p.nickname, u.email)), u.created_at;
end;
$$;

create or replace function public.chat_get_name_settings()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Log in om je chatnaam te bekijken.';
  end if;
  return jsonb_build_object(
    'nickname', (select p.nickname from public.chat_profiles p where p.user_id = auth.uid()),
    'can_change_name', coalesce((
      select ns.can_change_name
      from public.chat_name_settings ns
      where ns.user_id = auth.uid()
    ), true)
  );
end;
$$;

create or replace function public.chat_manage_user_name(
  p_user_id uuid,
  p_nickname text,
  p_can_change_name boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_names') then
    raise exception 'Je hebt geen rechten om chatnamen te beheren.';
  end if;
  if p_user_id is null or not exists (select 1 from auth.users u where u.id = p_user_id) then
    raise exception 'Dit account bestaat niet.';
  end if;
  if p_can_change_name is null then
    raise exception 'Kies of de gebruiker de naam zelf mag wijzigen.';
  end if;
  if p_nickname is not null then
    if char_length(btrim(p_nickname)) not between 1 and 24 then
      raise exception 'Een chatnaam moet 1 tot 24 tekens lang zijn.';
    end if;
    if lower(btrim(p_nickname)) = 'victorini'
       and not (
         exists (select 1 from public.chat_admins a where a.user_id = p_user_id)
         or exists (select 1 from public.chat_owners o where o.user_id = p_user_id)
       ) then
      raise exception 'Deze naam is voorbehouden aan admins en de owner.';
    end if;
    begin
      insert into public.chat_profiles (user_id, nickname, updated_at)
      values (p_user_id, btrim(p_nickname), now())
      on conflict (user_id) do update
        set nickname = excluded.nickname, updated_at = now();
    exception when unique_violation then
      raise exception 'Deze naam is al in gebruik.';
    end;
  end if;
  insert into public.chat_name_settings (user_id, can_change_name, updated_at)
  values (p_user_id, p_can_change_name, now())
  on conflict (user_id) do update
    set can_change_name = excluded.can_change_name, updated_at = now();
end;
$$;

create or replace function public.chat_manage_user_profile_permissions(
  p_user_id uuid,
  p_can_set_status boolean,
  p_can_set_avatar boolean
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_names') then
    raise exception 'Je hebt geen rechten om profielrechten te beheren.';
  end if;
  if p_user_id is null or not exists (select 1 from auth.users u where u.id = p_user_id) then
    raise exception 'Dit account bestaat niet.';
  end if;
  if p_can_set_status is null or p_can_set_avatar is null then
    raise exception 'Kies of de gebruiker een status en profielfoto mag instellen.';
  end if;

  insert into public.chat_profile_permissions (
    user_id, can_set_status, can_set_avatar, updated_at
  )
  values (p_user_id, p_can_set_status, p_can_set_avatar, now())
  on conflict (user_id) do update
    set can_set_status = excluded.can_set_status,
        can_set_avatar = excluded.can_set_avatar,
        updated_at = now();
end;
$$;

create or replace function public.chat_owner_set_user_profile(
  p_user_id uuid,
  p_status text,
  p_bio text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  clean_status text := btrim(coalesce(p_status, ''));
  clean_bio text := btrim(coalesce(p_bio, ''));
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen de owner kan profielen van andere gebruikers wijzigen.';
  end if;
  if p_user_id is null or not exists (select 1 from auth.users u where u.id = p_user_id) then
    raise exception 'Dit account bestaat niet.';
  end if;
  if exists (select 1 from public.chat_owners o where o.user_id = p_user_id) then
    raise exception 'Het profiel van een owner kan niet via gebruikersbeheer worden gewijzigd.';
  end if;
  if char_length(clean_status) > 48 then
    raise exception 'Een status mag maximaal 48 tekens lang zijn.';
  end if;
  if char_length(clean_bio) > 500 then
    raise exception 'Een bio mag maximaal 500 tekens lang zijn.';
  end if;
  update public.chat_profiles
  set status = clean_status, bio = clean_bio, updated_at = now()
  where user_id = p_user_id;
  if not found then
    raise exception 'Deze gebruiker heeft nog geen chatprofiel.';
  end if;
end;
$$;

create or replace function public.chat_set_user_role(p_user_id uuid, p_role text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen de eigenaar kan chatrollen wijzigen.';
  end if;
  if p_user_id is null or not exists (select 1 from auth.users u where u.id = p_user_id) then
    raise exception 'Dit account bestaat niet.';
  end if;
  if exists (select 1 from public.chat_owners o where o.user_id = p_user_id) then
    raise exception 'De eigenaarrol kan niet worden gewijzigd.';
  end if;
  if p_role is null or p_role not in ('member', 'moderator', 'admin') then
    raise exception 'Kies lid, moderator of admin.';
  end if;

  delete from public.chat_admins where user_id = p_user_id;
  delete from public.chat_moderators where user_id = p_user_id;
  if p_role = 'admin' then
    insert into public.chat_admins (user_id) values (p_user_id);
  elsif p_role = 'moderator' then
    insert into public.chat_moderators (user_id) values (p_user_id);
  end if;
end;
$$;

alter policy "Authenticated users can read messages" on public.chat_messages
  using (
    auth.uid() is not null
    and not public.chat_is_banned()
    and (room = 'algemeen' or (room = 'mod' and public.chat_is_moderator()))
  );

create or replace function public.chat_get_badge_visibility()
returns boolean
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Log in om chatinstellingen te bekijken.';
  end if;
  if not public.chat_is_moderator() then
    raise exception 'Alleen moderators, admins en de owner kunnen hun rolbadge verbergen.';
  end if;
  return coalesce((
    select p.hide_badge
    from public.chat_badge_preferences p
    where p.user_id = auth.uid()
  ), false);
end;
$$;

create or replace function public.chat_set_badge_visibility(p_hidden boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Log in om chatinstellingen te wijzigen.';
  end if;
  if not public.chat_is_moderator() then
    raise exception 'Alleen moderators, admins en de owner kunnen hun rolbadge verbergen.';
  end if;
  if p_hidden is null then
    raise exception 'Kies of je rolbadge zichtbaar is.';
  end if;
  insert into public.chat_badge_preferences (user_id, hide_badge, updated_at)
  values (auth.uid(), p_hidden, now())
  on conflict (user_id) do update
    set hide_badge = excluded.hide_badge,
        updated_at = excluded.updated_at;
end;
$$;

revoke all on function public.chat_get_badge_visibility() from public, anon;
revoke all on function public.chat_set_badge_visibility(boolean) from public, anon;
grant execute on function public.chat_get_badge_visibility() to authenticated;
grant execute on function public.chat_set_badge_visibility(boolean) to authenticated;

revoke all on public.chat_owners from public, anon, authenticated;
revoke all on function public.chat_is_owner() from public, anon;
revoke all on function public.chat_list_users() from public, anon;
revoke all on function public.chat_get_name_settings() from public, anon;
revoke all on function public.chat_manage_user_name(uuid, text, boolean) from public, anon;
revoke all on function public.chat_manage_user_profile_permissions(uuid, boolean, boolean) from public, anon;
revoke all on function public.chat_owner_set_user_profile(uuid, text, text) from public, anon;
revoke all on function public.chat_set_user_role(uuid, text) from public, anon;
grant execute on function public.chat_is_owner() to authenticated;
grant execute on function public.chat_list_users() to authenticated;
grant execute on function public.chat_get_name_settings() to authenticated;
grant execute on function public.chat_manage_user_name(uuid, text, boolean) to authenticated;
grant execute on function public.chat_manage_user_profile_permissions(uuid, boolean, boolean) to authenticated;
grant execute on function public.chat_owner_set_user_profile(uuid, text, text) to authenticated;
grant execute on function public.chat_set_user_role(uuid, text) to authenticated;
revoke all on function public.chat_list_blocked_word_attempts() from public, anon;
grant execute on function public.chat_list_blocked_word_attempts() to authenticated;

-- Register owner accounts. Add owners here by email; owner status is stored in chat_owners.

insert into public.chat_admins (user_id)
select id from auth.users
where lower(email) in (
  lower('victorerauw@sint-jozefsinstituut.be'),
  lower('sam.vanderstockt@olvczottegem.be')
)
on conflict (user_id) do nothing;

insert into public.chat_owners (user_id)
select id from auth.users
where lower(email) in (
  lower('victorerauw@sint-jozefsinstituut.be'),
  lower('sam.vanderstockt@olvczottegem.be')
)
on conflict (user_id) do nothing;

-- Owner-managed custom roles and selectable owner badges.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'yalsify-chat-emoji',
  'yalsify-chat-emoji',
  true,
  2097152,
  array['image/png', 'image/jpeg', 'image/gif', 'image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.chat_custom_emojis (
  emoji_id uuid primary key default gen_random_uuid(),
  name text not null unique check (name ~ '^[a-z0-9_]{2,24}$'),
  object_path text not null unique,
  mime_type text not null check (mime_type in ('image/png', 'image/jpeg', 'image/gif', 'image/webp')),
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.chat_custom_emojis enable row level security;
revoke all on public.chat_custom_emojis from public, anon, authenticated;

drop policy if exists "Owners upload Yalsify chat emojis" on storage.objects;
create policy "Owners upload Yalsify chat emojis"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'yalsify-chat-emoji'
    and public.chat_is_owner()
    and name ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$'
  );

drop policy if exists "Owners delete Yalsify chat emojis" on storage.objects;
create policy "Owners delete Yalsify chat emojis"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'yalsify-chat-emoji'
    and public.chat_is_owner()
  );

create table if not exists public.chat_custom_roles (
  role_id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 32),
  badge_label text not null check (char_length(btrim(badge_label)) between 1 and 16),
  badge_color text not null check (badge_color ~ '^#[0-9A-Fa-f]{6}$'),
  permissions jsonb not null default '{}'::jsonb
    check (jsonb_typeof(permissions) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists chat_custom_roles_name_unique_idx
  on public.chat_custom_roles (lower(name));

create table if not exists public.chat_owner_badge_settings (
  singleton boolean primary key default true check (singleton),
  badge_label text not null default 'OWNER'
    check (char_length(btrim(badge_label)) between 1 and 16),
  badge_color text not null default '#9a651c'
    check (badge_color ~ '^#[0-9A-Fa-f]{6}$'),
  badge_color_2 text not null default '#ec4899'
    check (badge_color_2 ~ '^#[0-9A-Fa-f]{6}$'),
  badge_effect text not null default 'solid'
    check (badge_effect in ('solid', 'gradient', 'rainbow')),
  badge_emoji uuid references public.chat_custom_emojis(emoji_id) on delete set null,
  updated_at timestamptz not null default now()
);
insert into public.chat_owner_badge_settings (singleton)
values (true) on conflict (singleton) do nothing;
alter table public.chat_owner_badge_settings enable row level security;
revoke all on public.chat_owner_badge_settings from public, anon, authenticated;

create or replace function public.chat_owner_role_badge_get()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.chat_is_owner() then
    raise exception 'Alleen owners kunnen de owner-badge bekijken.';
  end if;
  return (
    select jsonb_build_object(
      'badge_label', settings.badge_label,
      'badge_color', settings.badge_color,
      'badge_color_2', settings.badge_color_2,
      'badge_effect', settings.badge_effect,
      'badge_emoji', settings.badge_emoji
    )
    from public.chat_owner_badge_settings settings
    where settings.singleton
  );
end;
$$;

create or replace function public.chat_owner_role_badge_save(
  p_badge_label text,
  p_badge_color text,
  p_badge_color_2 text,
  p_badge_effect text,
  p_badge_emoji uuid
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or not public.chat_is_owner() then
    raise exception 'Alleen owners kunnen de owner-badge wijzigen.';
  end if;
  if p_badge_label is null or char_length(btrim(p_badge_label)) not between 1 and 16
     or p_badge_color is null or p_badge_color !~ '^#[0-9A-Fa-f]{6}$'
     or p_badge_color_2 is null or p_badge_color_2 !~ '^#[0-9A-Fa-f]{6}$'
     or p_badge_effect is null or p_badge_effect not in ('solid', 'gradient', 'rainbow')
     or (p_badge_emoji is not null and not exists (
       select 1 from public.chat_custom_emojis emoji where emoji.emoji_id = p_badge_emoji
     ))
  then
    raise exception 'Controleer de badge-instellingen.';
  end if;
  insert into public.chat_owner_badge_settings (
    singleton, badge_label, badge_color, badge_color_2, badge_effect, badge_emoji, updated_at
  ) values (
    true, btrim(p_badge_label), lower(p_badge_color), lower(p_badge_color_2),
    p_badge_effect, p_badge_emoji, now()
  )
  on conflict (singleton) do update
    set badge_label = excluded.badge_label,
        badge_color = excluded.badge_color,
        badge_color_2 = excluded.badge_color_2,
        badge_effect = excluded.badge_effect,
        badge_emoji = excluded.badge_emoji,
        updated_at = excluded.updated_at;
end;
$$;

create table if not exists public.chat_user_custom_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role_id uuid not null references public.chat_custom_roles(role_id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, role_id)
);

create table if not exists public.chat_role_rooms (
  room_id uuid primary key default gen_random_uuid(),
  role_id uuid not null references public.chat_custom_roles(role_id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 40),
  created_at timestamptz not null default now()
);
create unique index if not exists chat_role_rooms_name_unique_idx
  on public.chat_role_rooms (lower(name));

alter table public.chat_badge_preferences
  add column if not exists badge_role text
  check (badge_role is null or badge_role in ('owner', 'admin', 'moderator'));
alter table public.chat_badge_preferences
  drop constraint if exists chat_badge_preferences_badge_role_check;
alter table public.chat_custom_roles enable row level security;
alter table public.chat_user_custom_roles enable row level security;
alter table public.chat_role_rooms enable row level security;
revoke all on public.chat_custom_roles, public.chat_user_custom_roles, public.chat_role_rooms from public, anon, authenticated;

create or replace function public.chat_has_permission(p_permission text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when public.chat_is_owner() then true
    when p_permission = 'moderate_chat' then
      public.chat_is_admin() or exists (
        select 1 from public.chat_moderators where user_id = (select auth.uid())
      )
    when p_permission = 'manage_bans' then public.chat_is_admin()
    when p_permission = 'manage_names' then public.chat_is_admin()
    when p_permission = 'access_mod_chat' then
      public.chat_is_admin() or exists (
        select 1 from public.chat_moderators where user_id = (select auth.uid())
      )
    when p_permission = 'assign_roles' then false
    when p_permission in ('manage_blocked_words', 'manage_chat_rules', 'manage_rooms', 'manage_emojis', 'manage_minigames') then false
    else false
  end or exists (
    select 1
    from public.chat_user_custom_roles ur
    join public.chat_custom_roles r on r.role_id = ur.role_id
    where ur.user_id = (select auth.uid())
      and coalesce((r.permissions ->> p_permission)::boolean, false)
  );
$$;

drop policy if exists "Owners upload Yalsify chat emojis" on storage.objects;
drop policy if exists "Authorized users upload Yalsify chat emojis" on storage.objects;
create policy "Authorized users upload Yalsify chat emojis"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'yalsify-chat-emoji'
    and public.chat_has_permission('manage_emojis')
    and name ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$'
  );

drop policy if exists "Owners delete Yalsify chat emojis" on storage.objects;
drop policy if exists "Authorized users delete Yalsify chat emojis" on storage.objects;
create policy "Authorized users delete Yalsify chat emojis"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'yalsify-chat-emoji'
    and public.chat_has_permission('manage_emojis')
  );

create or replace function public.chat_can_access_room(p_room text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select p_room in ('algemeen', 'counting')
    or (p_room = 'mod' and public.chat_has_permission('access_mod_chat'))
    or exists (
      select 1
      from public.chat_role_rooms rr
      where rr.room_id::text = p_room
        and (
          public.chat_is_owner()
          or exists (
            select 1
            from public.chat_user_custom_roles ur
            where ur.user_id = (select auth.uid())
              and ur.role_id = rr.role_id
          )
        )
    );
$$;

create or replace function public.chat_list_rooms()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om de chatruimtes te bekijken.';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'room_id', available.room_id,
      'name', available.name
    ) order by available.sort_order, lower(available.name))
    from (
      select 'algemeen'::text as room_id, 'Algemeen'::text as name, 0 as sort_order
      union all
      select 'mod', 'Mod-chat', 1
      where public.chat_has_permission('access_mod_chat')
      union all
      select rr.room_id::text, rr.name, 2
      from public.chat_role_rooms rr
      where public.chat_is_owner()
         or exists (
           select 1
           from public.chat_user_custom_roles ur
           where ur.user_id = (select auth.uid())
             and ur.role_id = rr.role_id
         )
    ) available
  ), '[]'::jsonb);
end;
$$;

create or replace function public.chat_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.chat_is_owner()
    or exists (select 1 from public.chat_admins where user_id = (select auth.uid()));
$$;

create or replace function public.chat_is_moderator()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.chat_has_permission('moderate_chat');
$$;

create or replace function public.chat_get_role_context()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  role_options jsonb;
  selected_role text;
begin
  if auth.uid() is null then
    raise exception 'Log in om chatrollen te bekijken.';
  end if;
  select coalesce(jsonb_agg(available.role_option order by available.sort_order, available.label), '[]'::jsonb)
    into role_options
    from (
      select jsonb_build_object('value', 'owner', 'label', 'Owner') as role_option, 'Owner'::text as label, 1 as sort_order
      where public.chat_is_owner()
        and exists (select 1 from public.chat_owners where user_id = auth.uid())
      union all
      select jsonb_build_object('value', 'admin', 'label', 'Admin'), 'Admin', 2
      where public.chat_is_owner()
        and exists (select 1 from public.chat_admins where user_id = auth.uid())
      union all
      select jsonb_build_object('value', 'moderator', 'label', 'Mod'), 'Mod', 3
      where public.chat_is_owner()
        and exists (select 1 from public.chat_moderators where user_id = auth.uid())
      union all
      select jsonb_build_object('value', r.role_id::text, 'label', r.name || ' · ' || r.badge_label), r.name, 4
      from public.chat_user_custom_roles ur
      join public.chat_custom_roles r on r.role_id = ur.role_id
      where ur.user_id = auth.uid()
    ) available;

  select p.badge_role into selected_role
    from public.chat_badge_preferences p where p.user_id = auth.uid();
  if selected_role is null or not exists (
    select 1 from jsonb_array_elements(role_options) as available(item)
    where available.item ->> 'value' = selected_role
  ) then
    select coalesce(role_options -> 0 ->> 'value', '') into selected_role;
  end if;

  return jsonb_build_object(
    'can_moderate', public.chat_has_permission('moderate_chat'),
    'can_manage_bans', public.chat_has_permission('manage_bans'),
    'can_access_mod_chat', public.chat_has_permission('access_mod_chat'),
    'can_assign_roles', public.chat_has_permission('assign_roles'),
    'can_manage_names', public.chat_has_permission('manage_names'),
    'can_manage_blocked_words', public.chat_has_permission('manage_blocked_words'),
    'can_manage_chat_rules', public.chat_has_permission('manage_chat_rules'),
    'can_manage_rooms', public.chat_has_permission('manage_rooms'),
    'can_manage_emojis', public.chat_has_permission('manage_emojis'),
    'badge_options', role_options,
    'badge_role', selected_role
  );
end;
$$;

create or replace function public.chat_set_badge_role(p_role text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or p_role is null or not (
    (public.chat_is_owner() and (
      (p_role = 'owner' and exists (select 1 from public.chat_owners where user_id = auth.uid()))
      or (p_role = 'admin' and exists (select 1 from public.chat_admins where user_id = auth.uid()))
      or (p_role = 'moderator' and exists (select 1 from public.chat_moderators where user_id = auth.uid()))
    ))
    or exists (
      select 1 from public.chat_user_custom_roles ur
      where ur.user_id = auth.uid() and ur.role_id::text = p_role
    )
  ) then
    raise exception 'Je kunt alleen een badge kiezen van een rol die je hebt.';
  end if;
  insert into public.chat_badge_preferences (user_id, badge_role, updated_at)
  values (auth.uid(), p_role, now())
  on conflict (user_id) do update
    set badge_role = excluded.badge_role, updated_at = excluded.updated_at;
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
    ) order by lower(r.name))
    from public.chat_custom_roles r
  ), '[]'::jsonb);
end;
$$;

create or replace function public.chat_list_role_users()
returns table (user_id uuid, nickname text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() and not public.chat_has_permission('assign_roles') then
    raise exception 'Je mag geen rollen toewijzen.';
  end if;
  return query
    select u.id, coalesce(p.nickname, u.email::text, 'Gebruiker')
    from auth.users u
    left join public.chat_profiles p on p.user_id = u.id
    where not exists (select 1 from public.chat_owners o where o.user_id = u.id)
    order by lower(coalesce(p.nickname, u.email::text, ''));
end;
$$;

create or replace function public.chat_save_custom_role(
  p_role_id uuid,
  p_name text,
  p_badge_label text,
  p_badge_color text,
  p_permissions jsonb
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  saved_role_id uuid;
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen de eigenaar kan rollen aanmaken of wijzigen.';
  end if;
  if p_name is null or char_length(btrim(p_name)) not between 2 and 32
     or p_badge_label is null or char_length(btrim(p_badge_label)) not between 1 and 16
     or p_badge_color is null or p_badge_color !~ '^#[0-9A-Fa-f]{6}$'
     or jsonb_typeof(p_permissions) is distinct from 'object' then
    raise exception 'Controleer de naam, badge en machtigingen van de rol.';
  end if;
  if exists (
    select 1 from jsonb_object_keys(p_permissions) key
    where key not in (
      'moderate_chat', 'manage_bans', 'access_mod_chat', 'assign_roles',
      'manage_names', 'manage_blocked_words', 'manage_chat_rules', 'manage_rooms', 'manage_emojis',
      'manage_banner', 'manage_minigames', 'badge_emoji', 'badge_effect', 'badge_color_2'
    )
  ) or exists (
    select 1 from jsonb_each(p_permissions) permission
    where (
      permission.key in ('badge_emoji', 'badge_effect', 'badge_color_2')
      and jsonb_typeof(permission.value) <> 'string'
    ) or (
      permission.key not in ('badge_emoji', 'badge_effect', 'badge_color_2')
      and jsonb_typeof(permission.value) <> 'boolean'
    )
  ) then
    raise exception 'De rol bevat een onbekende of ongeldige machtiging.';
  end if;
  if char_length(coalesce(p_permissions ->> 'badge_emoji', '')) > 36
     or (
       char_length(coalesce(p_permissions ->> 'badge_emoji', '')) > 8
       and p_permissions ->> 'badge_emoji' !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
     )
     or not coalesce(p_permissions ->> 'badge_effect', 'solid') in ('solid', 'gradient', 'rainbow')
     or coalesce(p_permissions ->> 'badge_color_2', '#ec4899') !~ '^#[0-9A-Fa-f]{6}$'
     or (
       coalesce(p_permissions ->> 'badge_emoji', '') <> ''
       and p_permissions ->> 'badge_emoji' ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       and (
         not exists (
           select 1 from public.chat_custom_emojis emoji
           where emoji.emoji_id::text = p_permissions ->> 'badge_emoji'
         )
       )
     )
  then
    raise exception 'De badge-instellingen van de rol zijn ongeldig.';
  end if;

  if p_role_id is null then
    insert into public.chat_custom_roles (name, badge_label, badge_color, permissions)
    values (btrim(p_name), btrim(p_badge_label), lower(p_badge_color), p_permissions)
    returning role_id into saved_role_id;
  else
    update public.chat_custom_roles
       set name = btrim(p_name), badge_label = btrim(p_badge_label),
           badge_color = lower(p_badge_color), permissions = p_permissions,
           updated_at = now()
     where role_id = p_role_id
     returning role_id into saved_role_id;
    if saved_role_id is null then
      raise exception 'Deze rol bestaat niet meer.';
    end if;
  end if;
  return saved_role_id;
end;
$$;

create or replace function public.chat_set_custom_role_users(p_role_id uuid, p_user_ids uuid[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  role_permissions jsonb;
  requested_user_id uuid;
begin
  if not public.chat_is_owner() and not public.chat_has_permission('assign_roles') then
    raise exception 'Je mag geen rollen toewijzen.';
  end if;
  select permissions into role_permissions
    from public.chat_custom_roles where role_id = p_role_id;
  if role_permissions is null then
    raise exception 'Deze rol bestaat niet meer.';
  end if;
  if not public.chat_is_owner() and exists (
    select 1 from jsonb_each(role_permissions) permission
    where permission.value = 'true'::jsonb
      and not public.chat_has_permission(permission.key)
  ) then
    raise exception 'Je kunt geen rol toewijzen met machtigingen die je zelf niet hebt.';
  end if;
  if p_user_ids is null then
    raise exception 'Kies de accounts voor deze rol.';
  end if;
  foreach requested_user_id in array p_user_ids loop
    if not exists (select 1 from auth.users where id = requested_user_id)
       or exists (select 1 from public.chat_owners where user_id = requested_user_id) then
      raise exception 'Een geselecteerd account is ongeldig of is eigenaar.';
    end if;
  end loop;
  delete from public.chat_user_custom_roles where role_id = p_role_id;
  insert into public.chat_user_custom_roles (user_id, role_id)
    select distinct selected.user_id, p_role_id
    from unnest(p_user_ids) as selected(user_id)
    where exists (select 1 from auth.users where id = selected.user_id);
end;
$$;

create or replace function public.chat_set_user_custom_roles(p_user_id uuid, p_role_ids uuid[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen de eigenaar kan aangepaste rollen beheren in Chatbeheer.';
  end if;
  if p_user_id is null or not exists (select 1 from auth.users where id = p_user_id)
     or (
       exists (select 1 from public.chat_owners where user_id = p_user_id)
       and p_user_id <> auth.uid()
     ) then
    raise exception 'Dit account kan geen aangepaste rollen toegewezen krijgen.';
  end if;
  if p_role_ids is null then
    raise exception 'De rolkeuze ontbreekt.';
  end if;
  if exists (
    select 1
    from unnest(p_role_ids) selected(role_id)
    where not exists (
      select 1 from public.chat_custom_roles r where r.role_id = selected.role_id
    )
  ) then
    raise exception 'Een geselecteerde rol bestaat niet meer.';
  end if;
  delete from public.chat_user_custom_roles where user_id = p_user_id;
  insert into public.chat_user_custom_roles (user_id, role_id)
    select p_user_id, selected.role_id
    from (
      select distinct selected_role.role_id
      from unnest(p_role_ids) as selected_role(role_id)
    ) selected;
end;
$$;

create or replace function public.chat_list_owner_rooms()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_rooms') then
    raise exception 'Je hebt geen rechten om rolruimtes te beheren.';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'room_id', rr.room_id,
      'name', rr.name,
      'role_id', rr.role_id,
      'role_name', r.name
    ) order by lower(rr.name))
    from public.chat_role_rooms rr
    join public.chat_custom_roles r on r.role_id = rr.role_id
  ), '[]'::jsonb);
end;
$$;

create or replace function public.chat_create_role_room(p_name text, p_role_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare new_room_id uuid;
begin
  if not public.chat_has_permission('manage_rooms') then
    raise exception 'Je hebt geen rechten om rolruimtes te maken.';
  end if;
  if p_name is null or char_length(btrim(p_name)) not between 2 and 40 then
    raise exception 'De ruimtenaam moet 2 tot 40 tekens lang zijn.';
  end if;
  if p_role_id is null or not exists (
    select 1 from public.chat_custom_roles where role_id = p_role_id
  ) then
    raise exception 'Kies een bestaande aangepaste rol voor deze ruimte.';
  end if;
  insert into public.chat_role_rooms (name, role_id)
  values (btrim(p_name), p_role_id)
  returning room_id into new_room_id;
  return new_room_id;
end;
$$;

create or replace function public.chat_delete_role_room(p_room_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_rooms') then
    raise exception 'Je hebt geen rechten om rolruimtes te verwijderen.';
  end if;
  if not exists (select 1 from public.chat_role_rooms where room_id = p_room_id) then
    raise exception 'Deze rolruimte bestaat niet meer.';
  end if;
  delete from public.chat_messages where room = p_room_id::text;
  delete from public.chat_role_rooms where room_id = p_room_id;
end;
$$;

create or replace function public.chat_delete_custom_role(p_role_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then
    raise exception 'Alleen de eigenaar kan rollen verwijderen.';
  end if;
  delete from public.chat_messages
   where room in (
     select rr.room_id::text
     from public.chat_role_rooms rr
     where rr.role_id = p_role_id
   );
  delete from public.chat_custom_roles where role_id = p_role_id;
  if not found then
    raise exception 'Deze rol bestaat niet meer.';
  end if;
end;
$$;

drop function if exists public.chat_list_messages(text);
create function public.chat_list_messages(p_room text)
returns table (
  id uuid,
  room text,
  nickname text,
  content text,
  created_at timestamptz,
  user_id uuid,
  is_admin boolean,
  is_moderator boolean,
  is_owner boolean,
  is_badge_hidden boolean,
  badge_label text,
  badge_color text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om de chat te gebruiken.';
  end if;
  if p_room is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  return query
    select m.id, m.room, m.nickname, m.content, m.created_at, m.user_id,
      not coalesce(bp.hide_badge, false) and badge.role_key = 'admin',
      not coalesce(bp.hide_badge, false) and badge.role_key = 'moderator',
      not coalesce(bp.hide_badge, false) and badge.role_key = 'owner',
      coalesce(bp.hide_badge, false),
      badge.label,
      badge.color
    from public.chat_messages m
    left join public.chat_badge_preferences bp on bp.user_id = m.user_id
    left join lateral (
      select chosen.role_key, chosen.label, chosen.color
      from (
        select
          'custom'::text as role_key,
          case
            when coalesce(r.permissions ->> 'badge_emoji', '') = '' then r.badge_label
            else (r.permissions ->> 'badge_emoji') || ' ' || r.badge_label
          end as label,
          r.badge_color as color,
          case when bp.badge_role = r.role_id::text then 0 else 1 end as priority,
          lower(r.name) as sort_key
        from public.chat_user_custom_roles ur
        join public.chat_custom_roles r on r.role_id = ur.role_id
        where ur.user_id = m.user_id
          and (
            bp.badge_role = r.role_id::text
            or (bp.badge_role is null and (
              not public.chat_is_owner()
              or not exists (select 1 from public.chat_owners o where o.user_id = m.user_id)
                and not exists (select 1 from public.chat_admins a where a.user_id = m.user_id)
                and not exists (select 1 from public.chat_moderators mod where mod.user_id = m.user_id)
            ))
          )
        union all
        select
          'owner', 'OWNER', '#9a651c', 1, 'owner'
        where exists (select 1 from public.chat_owners o where o.user_id = m.user_id)
          and (bp.badge_role = 'owner' or bp.badge_role is null)
        union all
        select
          'admin', 'ADMIN', '#344256', 2, 'admin'
        where exists (select 1 from public.chat_admins a where a.user_id = m.user_id)
          and (bp.badge_role = 'admin' or bp.badge_role is null)
        union all
        select
          'moderator', 'MOD', '#267454', 3, 'moderator'
        where exists (select 1 from public.chat_moderators mod where mod.user_id = m.user_id)
          and (bp.badge_role = 'moderator' or (bp.badge_role is null and not exists (
            select 1 from public.chat_owners o where o.user_id = m.user_id
          ) and not exists (
            select 1 from public.chat_admins a where a.user_id = m.user_id
          )))
        order by 4, 5
        limit 1
      ) chosen
    ) badge on true
    where m.room = p_room
    order by m.created_at desc
    limit 100;
end;
$$;

-- Custom permissions are enforced by the RPCs, not just hidden UI controls.
create or replace function public.chat_ban_user(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare target_nickname text;
begin
  if not public.chat_has_permission('manage_bans') then raise exception 'Je mag geen gebruikers bannen.'; end if;
  if p_user_id is null or p_user_id = auth.uid() then raise exception 'Ongeldige chatgebruiker.'; end if;
  if exists (select 1 from public.chat_admins where user_id = p_user_id)
     or exists (select 1 from public.chat_owners where user_id = p_user_id) then
    raise exception 'Een beheeraccount kan niet worden geband.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  insert into public.chat_bans (user_id, banned_by) values (p_user_id, auth.uid()) on conflict (user_id) do nothing;
  if found then
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('ban', auth.uid(), p_user_id, target_nickname);
  end if;
end;
$$;

create or replace function public.chat_unban_user(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare target_nickname text;
begin
  if not public.chat_has_permission('manage_bans') then raise exception 'Je mag geen bans opheffen.'; end if;
  if p_user_id is null then raise exception 'De chatgebruiker kon niet worden bepaald.'; end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  delete from public.chat_bans where user_id = p_user_id;
  if found then
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('unban', auth.uid(), p_user_id, target_nickname);
  end if;
end;
$$;

create or replace function public.chat_mute_user(p_user_id uuid, p_minutes integer)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare target_nickname text;
begin
  if not public.chat_has_permission('moderate_chat') then raise exception 'Je mag geen gebruikers dempen.'; end if;
  if p_user_id is null or p_user_id = auth.uid()
     or exists (select 1 from public.chat_admins where user_id = p_user_id)
     or exists (select 1 from public.chat_owners where user_id = p_user_id) then
    raise exception 'Ongeldige chatgebruiker.';
  end if;
  if p_minutes is null or p_minutes not between 1 and 10080 then raise exception 'Een demping moet 1 minuut tot 7 dagen duren.'; end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  insert into public.chat_mutes (user_id, muted_by, expires_at)
  values (p_user_id, auth.uid(), now() + make_interval(mins => p_minutes))
  on conflict (user_id) do update set muted_by = excluded.muted_by, expires_at = excluded.expires_at, created_at = now();
  insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
  values ('mute', auth.uid(), p_user_id, target_nickname);
end;
$$;

create or replace function public.chat_delete_message(p_message_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare deleted_message public.chat_messages%rowtype;
begin
  if not public.chat_has_permission('moderate_chat') then raise exception 'Je mag geen berichten verwijderen.'; end if;
  delete from public.chat_messages where id = p_message_id returning * into deleted_message;
  if not found then raise exception 'Dit bericht bestaat niet meer.'; end if;
  insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, message_content)
  values ('delete', auth.uid(), deleted_message.user_id, deleted_message.nickname, deleted_message.content);
end;
$$;

revoke all on function public.chat_has_permission(text) from public, anon;
revoke all on function public.chat_owner_role_badge_get() from public, anon;
revoke all on function public.chat_owner_role_badge_save(text, text, text, text, uuid) from public, anon;
revoke all on function public.chat_get_role_context() from public, anon;
revoke all on function public.chat_set_badge_role(text) from public, anon;
revoke all on function public.chat_list_custom_roles() from public, anon;
revoke all on function public.chat_list_role_users() from public, anon;
revoke all on function public.chat_save_custom_role(uuid, text, text, text, jsonb) from public, anon;
revoke all on function public.chat_set_custom_role_users(uuid, uuid[]) from public, anon;
revoke all on function public.chat_delete_custom_role(uuid) from public, anon;
grant execute on function public.chat_has_permission(text) to authenticated;
grant execute on function public.chat_owner_role_badge_get() to authenticated;
grant execute on function public.chat_owner_role_badge_save(text, text, text, text, uuid) to authenticated;
grant execute on function public.chat_get_role_context() to authenticated;
grant execute on function public.chat_set_badge_role(text) to authenticated;
grant execute on function public.chat_list_custom_roles() to authenticated;
grant execute on function public.chat_list_role_users() to authenticated;
grant execute on function public.chat_save_custom_role(uuid, text, text, text, jsonb) to authenticated;
grant execute on function public.chat_set_custom_role_users(uuid, uuid[]) to authenticated;
grant execute on function public.chat_set_user_custom_roles(uuid, uuid[]) to authenticated;
grant execute on function public.chat_list_rooms() to authenticated;
grant execute on function public.chat_list_owner_rooms() to authenticated;
grant execute on function public.chat_create_role_room(text, uuid) to authenticated;
grant execute on function public.chat_delete_role_room(uuid) to authenticated;
grant execute on function public.chat_delete_custom_role(uuid) to authenticated;
revoke all on function public.chat_list_messages(text) from public, anon;
grant execute on function public.chat_list_messages(text) to authenticated;

alter policy "Authenticated users can read messages" on public.chat_messages
  using (
    auth.uid() is not null
    and not public.chat_is_banned()
    and public.chat_can_access_room(room)
  );
alter policy "Authenticated users can send messages" on public.chat_messages
  with check (
    user_id = auth.uid()
    and not public.chat_is_banned()
    and public.chat_can_access_room(room)
  );

create or replace function public.chat_find_blocked_name_word(p_nickname text)
returns text
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  normalized_name text;
  normalized_word text;
  blocked_word text;
begin
  normalized_name := regexp_replace(
    translate(lower(coalesce(p_nickname, '')), '013456789', 'oieasgtbg'),
    '[^a-z]',
    '',
    'g'
  );
  normalized_name := regexp_replace(normalized_name, '([a-z])\1+', '\1', 'g');
  for blocked_word in
    select w.word
    from public.chat_blocked_words w
    where not exists (
      select 1 from public.chat_unblocked_words u where u.word = w.word
    )
    order by char_length(w.word) desc
  loop
    normalized_word := regexp_replace(
      translate(lower(blocked_word), '013456789', 'oieasgtbg'),
      '[^a-z]',
      '',
      'g'
    );
    normalized_word := regexp_replace(normalized_word, '([a-z])\1+', '\1', 'g');
    if normalized_word <> '' and position(normalized_word in normalized_name) > 0 then
      return blocked_word;
    end if;
  end loop;
  return null;
end;
$$;

create or replace function public.chat_validate_nickname(p_nickname text, p_room text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  name_change_allowed boolean;
  current_nickname text;
  blocked_word text;
begin
  if current_user_id is null then raise exception 'Log in om een chatnaam te gebruiken.'; end if;
  if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;
  if p_room is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  if p_nickname is null or char_length(btrim(p_nickname)) not between 1 and 24 then
    raise exception 'Je naam moet 1 tot 24 tekens lang zijn.';
  end if;

  select ns.can_change_name into name_change_allowed
  from public.chat_name_settings ns
  where ns.user_id = current_user_id
  for update;
  if not found then name_change_allowed := true; end if;
  select p.nickname into current_nickname
  from public.chat_profiles p
  where p.user_id = current_user_id;

  if exists (
    select 1 from public.chat_name_approvals a
    where a.user_id = current_user_id and lower(a.nickname) = lower(btrim(p_nickname))
  ) then
    return true;
  end if;
  blocked_word := public.chat_find_blocked_name_word(p_nickname);
  if blocked_word is not null then
    insert into public.chat_blocked_word_attempts (user_id, nickname, room, matched_word, attempt_type)
    values (current_user_id, btrim(p_nickname), p_room, blocked_word, 'name');
    return false;
  end if;
  if not name_change_allowed and current_nickname is not null and current_nickname is distinct from btrim(p_nickname) then
    raise exception 'Een beheerder heeft wijzigen van je chatnaam geblokkeerd.';
  end if;
  if lower(btrim(p_nickname)) = 'victorini' and not public.chat_is_admin() then
    raise exception 'Deze naam is voorbehouden aan de owner.';
  end if;

  begin
    insert into public.chat_profiles (user_id, nickname, updated_at)
    values (current_user_id, btrim(p_nickname), now())
    on conflict (user_id) do update
      set nickname = excluded.nickname, updated_at = now();
  exception when unique_violation then
    raise exception 'Deze naam is al in gebruik.';
  end;
  return true;
end;
$$;

create or replace function public.chat_approve_blocked_name(p_attempt_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  blocked_attempt public.chat_blocked_word_attempts%rowtype;
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag geblokkeerde namen niet goedkeuren.';
  end if;
  if p_attempt_id is null then raise exception 'De melding kon niet worden bepaald.'; end if;
  select a.* into blocked_attempt
  from public.chat_blocked_word_attempts a
  where a.id = p_attempt_id and a.attempt_type = 'name'
  for update;
  if not found or blocked_attempt.user_id is null then
    raise exception 'Deze naam-melding bestaat niet meer.';
  end if;
  if lower(blocked_attempt.nickname) = 'victorini'
     and not (
       exists (select 1 from public.chat_admins a where a.user_id = blocked_attempt.user_id)
       or exists (select 1 from public.chat_owners o where o.user_id = blocked_attempt.user_id)
     ) then
    raise exception 'Deze naam is voorbehouden aan de owner.';
  end if;

  begin
    insert into public.chat_profiles (user_id, nickname, updated_at)
    values (blocked_attempt.user_id, btrim(blocked_attempt.nickname), now())
    on conflict (user_id) do update
      set nickname = excluded.nickname, updated_at = now();
  exception when unique_violation then
    raise exception 'Deze naam is al in gebruik door een ander account.';
  end;
  delete from public.chat_name_approvals a
  where a.user_id = blocked_attempt.user_id
    and lower(a.nickname) = lower(btrim(blocked_attempt.nickname));
  insert into public.chat_name_approvals (user_id, nickname, approved_at)
  values (blocked_attempt.user_id, btrim(blocked_attempt.nickname), now())
  on conflict (user_id, lower(nickname)) do update
    set approved_at = excluded.approved_at;
  delete from public.chat_blocked_word_attempts a
  where a.user_id = blocked_attempt.user_id
    and a.attempt_type = 'name'
    and lower(a.nickname) = lower(blocked_attempt.nickname);
  return jsonb_build_object('user_id', blocked_attempt.user_id, 'nickname', btrim(blocked_attempt.nickname));
end;
$$;

create or replace function public.chat_send_message(p_room text, p_nickname text, p_content text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  new_message_id uuid;
  active_nickname text;
  name_change_allowed boolean;
  blocked_word text;
  normalized_content text;
  normalized_word text;
  word_pattern text;
  word_position integer;
  restriction_reason text;
begin
  if current_user_id is null then raise exception 'Log in om te chatten.'; end if;
  select b.reason into restriction_reason from public.chat_bans b where b.user_id = current_user_id;
  if found then
    raise exception 'Dit account is geblokkeerd voor de chat. Reden: %',
      coalesce(nullif(restriction_reason, ''), 'Niet opgegeven');
  end if;
  if p_room is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  if p_nickname is null or char_length(btrim(p_nickname)) not between 1 and 24 then
    raise exception 'Je naam moet 1 tot 24 tekens lang zijn.';
  end if;
  if p_content is null or char_length(btrim(p_content)) not between 1 and 1000 then
    raise exception 'Een bericht moet 1 tot 1000 tekens lang zijn.';
  end if;
  if btrim(p_content) ~* '(^|[^[:alnum:]_@.-])((https?://|www[.])[^[:space:]]+|[[:alnum:]][[:alnum:].-]*[.][[:alpha:]]{2,}([/:?#][^[:space:]]*)?|[0-9]{1,3}([.][0-9]{1,3}){3}(:[0-9]{1,5})?(/[^[:space:]]*)?)' then
    raise exception 'Links delen is niet toegestaan in de chat.';
  end if;
  delete from public.chat_mutes where user_id = current_user_id and expires_at <= now();
  select m.reason into restriction_reason
  from public.chat_mutes m where m.user_id = current_user_id and m.expires_at > now();
  if found then
    raise exception 'Je account is tijdelijk gedempt in de chat. Reden: %',
      coalesce(nullif(restriction_reason, ''), 'Niet opgegeven');
  end if;
  select p.nickname into active_nickname
  from public.chat_profiles p
  where p.user_id = current_user_id;
  if active_nickname is null then
    raise exception 'Sla eerst je chatnaam op voordat je chat.';
  end if;
  if not exists (
    select 1 from public.chat_name_approvals a
    where a.user_id = current_user_id and lower(a.nickname) = lower(active_nickname)
  ) then
    blocked_word := public.chat_find_blocked_name_word(active_nickname);
    if blocked_word is not null then
      insert into public.chat_blocked_word_attempts (user_id, nickname, room, matched_word, attempt_type)
      values (current_user_id, active_nickname, p_room, blocked_word, 'name');
      return null;
    end if;
  end if;
  normalized_content := regexp_replace(
    translate(lower(p_content), '013457@$!|', 'oieastasii'),
    '(.)\1+',
    '\1',
    'g'
  );
  for blocked_word in
    select w.word
    from public.chat_blocked_words w
    where not exists (
      select 1 from public.chat_unblocked_words u where u.word = w.word
    )
    order by char_length(w.word) desc
  loop
    normalized_word := regexp_replace(
      translate(lower(blocked_word), '013457@$!|', 'oieastasii'),
      '(.)\1+',
      '\1',
      'g'
    );
    word_pattern := '';
    for word_position in 1..char_length(normalized_word) loop
      if word_position > 1 then word_pattern := word_pattern || '[^[:alnum:]]*'; end if;
      word_pattern := word_pattern || substr(normalized_word, word_position, 1);
    end loop;
    if normalized_content ~* ('(^|[^[:alnum:]_])' || word_pattern || '([^[:alnum:]_]|$)') then
      exit;
    end if;
    blocked_word := null;
  end loop;
  if blocked_word is not null then
    insert into public.chat_blocked_word_attempts (user_id, nickname, room, matched_word)
    values (current_user_id, active_nickname, p_room, blocked_word);
    return null;
  end if;
  if lower(active_nickname) = 'victorini' and not public.chat_is_admin() then
    raise exception 'Deze naam is gereserveerd voor de eigenaar.';
  end if;
  insert into public.chat_messages (room, nickname, content, user_id)
  values (p_room, active_nickname, btrim(p_content), current_user_id)
  returning id into new_message_id;
  return new_message_id;
end;
$$;

create or replace function public.chat_list_bans()
returns table (user_id uuid, nickname text, created_at timestamptz)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_bans') then
    raise exception 'Je mag gebande gebruikers niet bekijken.';
  end if;
  return query
    select b.user_id, coalesce(p.nickname, 'Onbekende gebruiker'), b.created_at
    from public.chat_bans b
    left join public.chat_profiles p on p.user_id = b.user_id
    order by b.created_at desc;
end;
$$;

create or replace function public.chat_list_moderation_logs()
returns table (
  id bigint,
  action text,
  actor_user_id uuid,
  target_user_id uuid,
  target_nickname text,
  message_content text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag het moderatielogboek niet bekijken.';
  end if;
  return query
    select l.id, l.action, l.actor_user_id, l.target_user_id,
           l.target_nickname, l.message_content, l.created_at
    from public.chat_moderation_logs l
    order by l.created_at desc
    limit 200;
end;
$$;

drop function if exists public.chat_list_blocked_word_attempts();

create function public.chat_list_blocked_word_attempts()
returns table (
  id bigint,
  nickname text,
  user_id uuid,
  user_email text,
  room text,
  matched_word text,
  attempt_type text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag woordfiltermeldingen niet bekijken.';
  end if;
  return query
    select a.id, a.nickname, a.user_id, u.email::text, a.room,
           a.matched_word, a.attempt_type, a.created_at
    from public.chat_blocked_word_attempts a
    left join auth.users u on u.id = a.user_id
    order by a.created_at desc
    limit 50;
end;
$$;

revoke all on function public.chat_send_message(text, text, text) from public, anon;
revoke all on function public.chat_find_blocked_name_word(text) from public, anon, authenticated;
revoke all on function public.chat_validate_nickname(text, text) from public, anon;
revoke all on function public.chat_approve_blocked_name(bigint) from public, anon;
revoke all on function public.chat_list_bans() from public, anon;
revoke all on function public.chat_list_moderation_logs() from public, anon;
revoke all on function public.chat_list_blocked_word_attempts() from public, anon;
grant execute on function public.chat_send_message(text, text, text) to authenticated;
grant execute on function public.chat_validate_nickname(text, text) to authenticated;
grant execute on function public.chat_approve_blocked_name(bigint) to authenticated;
grant execute on function public.chat_list_bans() to authenticated;
grant execute on function public.chat_list_moderation_logs() to authenticated;
grant execute on function public.chat_list_blocked_word_attempts() to authenticated;

create or replace function public.chat_list_blocked_words()
returns table (word text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_blocked_words') then
    raise exception 'Je hebt geen rechten om geblokkeerde woorden te bekijken.';
  end if;
  return query
    select blocked.word
    from public.chat_blocked_words blocked
    where not exists (
      select 1 from public.chat_unblocked_words unblocked where unblocked.word = blocked.word
    )
    order by blocked.word;
end;
$$;

create or replace function public.chat_add_blocked_word(p_word text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare normalized_word text;
begin
  if not public.chat_has_permission('manage_blocked_words') then
    raise exception 'Je hebt geen rechten om geblokkeerde woorden toe te voegen.';
  end if;
  normalized_word := lower(btrim(p_word));
  if normalized_word is null
     or char_length(normalized_word) not between 1 and 80
     or normalized_word !~ '^[[:alnum:]]+$' then
    raise exception 'Een geblokkeerd woord moet 1 tot 80 letters of cijfers bevatten.';
  end if;
  delete from public.chat_unblocked_words where word = normalized_word;
  insert into public.chat_blocked_words (word)
  values (normalized_word)
  on conflict (word) do nothing;
end;
$$;

create or replace function public.chat_remove_blocked_word(p_word text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare normalized_word text;
begin
  if not public.chat_has_permission('manage_blocked_words') then
    raise exception 'Je hebt geen rechten om geblokkeerde woorden te verwijderen.';
  end if;
  normalized_word := lower(btrim(p_word));
  if normalized_word is null
     or char_length(normalized_word) not between 1 and 80
     or normalized_word !~ '^[[:alnum:]]+$' then
    raise exception 'Een geblokkeerd woord moet 1 tot 80 letters of cijfers bevatten.';
  end if;
  if not exists (
    select 1 from public.chat_blocked_words where word = normalized_word
  ) then
    raise exception 'Dit woord staat niet meer in het chatfilter.';
  end if;
  insert into public.chat_unblocked_words (word, unblocked_at)
  values (normalized_word, now())
  on conflict (word) do update
    set unblocked_at = excluded.unblocked_at;
end;
$$;

revoke all on function public.chat_list_blocked_words() from public, anon;
revoke all on function public.chat_add_blocked_word(text) from public, anon;
revoke all on function public.chat_remove_blocked_word(text) from public, anon;
grant execute on function public.chat_list_blocked_words() to authenticated;
grant execute on function public.chat_add_blocked_word(text) to authenticated;
grant execute on function public.chat_remove_blocked_word(text) to authenticated;

create or replace function public.chat_list_custom_emojis()
returns table (emoji_id uuid, name text, object_path text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om chatemoji te bekijken.';
  end if;
  return query
    select e.emoji_id, e.name, e.object_path
    from public.chat_custom_emojis e
    order by lower(e.name);
end;
$$;

create or replace function public.chat_add_custom_emoji(
  p_name text,
  p_object_path text,
  p_mime_type text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_name text;
  emoji_id uuid;
begin
  if not public.chat_has_permission('manage_emojis') then
    raise exception 'Je hebt geen rechten om eigen emoji toe te voegen.';
  end if;
  normalized_name := lower(btrim(p_name));
  if normalized_name is null or normalized_name !~ '^[a-z0-9_]{2,24}$' then
    raise exception 'De emojinaam moet 2 tot 24 letters, cijfers of underscores bevatten.';
  end if;
  if p_object_path is null or
     p_object_path !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$' then
    raise exception 'Ongeldig emoji-bestandspad.';
  end if;
  if p_mime_type is null or p_mime_type not in ('image/png', 'image/jpeg', 'image/gif', 'image/webp') then
    raise exception 'Alleen PNG, JPG, GIF en WebP zijn toegestaan.';
  end if;
  insert into public.chat_custom_emojis (name, object_path, mime_type, created_by)
  values (normalized_name, p_object_path, p_mime_type, auth.uid())
  returning chat_custom_emojis.emoji_id into emoji_id;
  return emoji_id;
exception
  when unique_violation then
    raise exception 'Deze emojinaam is al in gebruik.';
end;
$$;

revoke all on function public.chat_list_custom_emojis() from public, anon;
revoke all on function public.chat_add_custom_emoji(text, text, text) from public, anon;
grant execute on function public.chat_list_custom_emojis() to authenticated;
grant execute on function public.chat_add_custom_emoji(text, text, text) to authenticated;

revoke all on function public.chat_can_access_room(text) from public, anon;
revoke all on function public.chat_list_rooms() from public, anon;
revoke all on function public.chat_list_owner_rooms() from public, anon;
revoke all on function public.chat_create_role_room(text, uuid) from public, anon;
revoke all on function public.chat_delete_role_room(uuid) from public, anon;
revoke all on function public.chat_set_user_custom_roles(uuid, uuid[]) from public, anon;
grant execute on function public.chat_can_access_room(text) to authenticated;

alter table public.chat_blocked_word_attempts
  drop constraint if exists chat_blocked_word_attempts_room_check;
alter table public.chat_blocked_word_attempts
  add constraint chat_blocked_word_attempts_room_check
  check (
    room in ('algemeen', 'mod')
    or room ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
  );

-- Persistent profile settings and verified badge for the designated owner.
alter table public.chat_profiles
  add column if not exists avatar_path text;
alter table public.chat_badge_preferences
  add column if not exists use_verified_badge boolean not null default false;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'yalsify-chat-avatars',
  'yalsify-chat-avatars',
  true,
  2097152,
  array['image/png', 'image/jpeg', 'image/gif', 'image/webp']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Chat users upload their own avatars" on storage.objects;
create policy "Chat users upload their own avatars"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'yalsify-chat-avatars'
    and not public.chat_is_banned()
    and split_part(name, '/', 1) = auth.uid()::text
    and (public.chat_is_owner() or coalesce((
      select p.can_set_avatar from public.chat_profile_permissions p
      where p.user_id = auth.uid()
    ), true))
    and name ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$'
  );
drop policy if exists "Chat users delete their own avatars" on storage.objects;
create policy "Chat users delete their own avatars"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'yalsify-chat-avatars'
    and split_part(name, '/', 1) = auth.uid()::text
    and (public.chat_is_owner() or coalesce((
      select p.can_set_avatar from public.chat_profile_permissions p
      where p.user_id = auth.uid()
    ), true))
  );

create or replace function public.chat_sync_profile_nickname_to_messages()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    update public.chat_messages
    set nickname = new.nickname
    where user_id = new.user_id
      and nickname is distinct from new.nickname;
  elsif old.nickname is distinct from new.nickname then
    update public.chat_messages
    set nickname = new.nickname
    where user_id = new.user_id
      and nickname is distinct from new.nickname;
  end if;
  return new;
end;
$$;

drop trigger if exists chat_profiles_sync_nickname_messages on public.chat_profiles;
create trigger chat_profiles_sync_nickname_messages
  after insert or update of nickname on public.chat_profiles
  for each row execute function public.chat_sync_profile_nickname_to_messages();

update public.chat_messages m
set nickname = p.nickname
from public.chat_profiles p
where p.user_id = m.user_id
  and m.nickname is distinct from p.nickname;

create or replace function public.chat_validate_nickname(p_nickname text, p_room text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  name_change_allowed boolean;
  current_nickname text;
  blocked_word text;
begin
  if current_user_id is null then raise exception 'Log in om een chatnaam te gebruiken.'; end if;
  if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;
  if p_room is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  if p_nickname is null or char_length(btrim(p_nickname)) not between 1 and 24 then
    raise exception 'Je naam moet 1 tot 24 tekens lang zijn.';
  end if;
  select ns.can_change_name into name_change_allowed
  from public.chat_name_settings ns
  where ns.user_id = current_user_id
  for update;
  if not found then name_change_allowed := true; end if;
  select p.nickname into current_nickname
  from public.chat_profiles p where p.user_id = current_user_id;
  if exists (
    select 1 from public.chat_name_approvals a
    where a.user_id = current_user_id and lower(a.nickname) = lower(btrim(p_nickname))
  ) then
    return true;
  end if;
  blocked_word := public.chat_find_blocked_name_word(p_nickname);
  if blocked_word is not null then
    insert into public.chat_blocked_word_attempts (user_id, nickname, room, matched_word, attempt_type)
    values (current_user_id, btrim(p_nickname), p_room, blocked_word, 'name');
    return false;
  end if;
  if not name_change_allowed and current_nickname is not null and current_nickname is distinct from btrim(p_nickname) then
    raise exception 'Een beheerder heeft wijzigen van je chatnaam geblokkeerd.';
  end if;
  if lower(btrim(p_nickname)) = 'victorini' and not public.chat_is_admin() then
    raise exception 'Deze naam is voorbehouden aan de owner.';
  end if;
  return true;
end;
$$;

create or replace function public.chat_save_own_name(p_nickname text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_validate_nickname(p_nickname, 'algemeen') then
    raise exception 'Je chatnaam bevat een geblokkeerd woord. Er is een melding naar de moderators gestuurd.';
  end if;
  begin
    insert into public.chat_profiles (user_id, nickname, updated_at)
    values (auth.uid(), btrim(p_nickname), now())
    on conflict (user_id) do update
      set nickname = excluded.nickname, updated_at = now();
  exception when unique_violation then
    raise exception 'Deze naam is al in gebruik.';
  end;
  return btrim(p_nickname);
end;
$$;

create or replace function public.chat_get_name_settings()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Log in om je chatnaam te bekijken.'; end if;
  return jsonb_build_object(
    'nickname', (select p.nickname from public.chat_profiles p where p.user_id = auth.uid()),
    'avatar_path', (select p.avatar_path from public.chat_profiles p where p.user_id = auth.uid()),
    'show_verified_badge', coalesce((
      select b.use_verified_badge from public.chat_badge_preferences b where b.user_id = auth.uid()
    ), false),
    'can_change_name', coalesce((
      select n.can_change_name from public.chat_name_settings n where n.user_id = auth.uid()
    ), true)
  );
end;
$$;

create or replace function public.chat_set_own_avatar(p_object_path text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_path text;
begin
  if auth.uid() is null or public.chat_is_banned() then raise exception 'Log in om een profielfoto te wijzigen.'; end if;
  if not exists (select 1 from public.chat_profiles p where p.user_id = auth.uid()) then
    raise exception 'Sla eerst je chatnaam op voordat je een profielfoto kiest.';
  end if;
  if not coalesce((
    select p.can_set_avatar from public.chat_profile_permissions p where p.user_id = auth.uid()
  ), true) then
    raise exception 'Een beheerder heeft profielfoto instellen geblokkeerd.';
  end if;
  if p_object_path is null or p_object_path !~* (
    '^' || auth.uid()::text || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|gif|webp)$'
  ) then
    raise exception 'Ongeldig profielfotobestand.';
  end if;
  select p.avatar_path into current_path
  from public.chat_profiles p where p.user_id = auth.uid() for update;
  update public.chat_profiles
  set avatar_path = p_object_path, updated_at = now()
  where user_id = auth.uid();
  return current_path;
end;
$$;

create or replace function public.chat_set_verified_badge(p_enabled boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_is_owner() then raise exception 'Alleen de owner kan de verified-badge instellen.'; end if;
  if p_enabled is null then raise exception 'Kies of je verified-badge zichtbaar is.'; end if;
  insert into public.chat_badge_preferences (user_id, use_verified_badge, updated_at)
  values (auth.uid(), p_enabled, now())
  on conflict (user_id) do update
    set use_verified_badge = excluded.use_verified_badge,
        updated_at = excluded.updated_at;
end;
$$;

drop function if exists public.chat_list_messages(text);
create function public.chat_list_messages(p_room text)
returns table (
  id uuid,
  room text,
  nickname text,
  content text,
  created_at timestamptz,
  user_id uuid,
  is_admin boolean,
  is_moderator boolean,
  is_owner boolean,
  is_badge_hidden boolean,
  badge_label text,
  badge_color text,
  badge_color_2 text,
  badge_effect text,
  avatar_path text,
  is_verified_badge boolean,
  reply_to_message_id uuid,
  reply_to_nickname text,
  reply_to_content text,
  reactions jsonb,
  pinned_at timestamptz,
  pinned_by uuid,
  edited_at timestamptz,
  bot_key text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then raise exception 'Log in om de chat te gebruiken.'; end if;
  if p_room is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  return query
    select m.id, m.room, coalesce(bot.nickname, profile.nickname, m.nickname), m.content, m.created_at, m.user_id,
      not coalesce(bp.hide_badge, false) and badge.role_key = 'admin',
      not coalesce(bp.hide_badge, false) and badge.role_key = 'moderator',
      not coalesce(bp.hide_badge, false) and badge.role_key = 'owner',
      coalesce(bp.hide_badge, false),
      badge.label,
      badge.color,
      badge.color_2,
      badge.effect,
      coalesce(profile.avatar_path, bot.avatar_path),
      not coalesce(bp.hide_badge, false)
        and coalesce(bp.use_verified_badge, false)
        and exists (
          select 1 from public.chat_owners o where o.user_id = m.user_id
        ),
      reply.id,
      coalesce(reply_bot.nickname, reply_profile.nickname, reply.nickname),
      reply.content,
      coalesce((
        select jsonb_agg(
          jsonb_build_object(
            'emoji', grouped.emoji,
            'count', grouped.reaction_count,
            'reacted_by_me', grouped.reacted_by_me
          ) order by grouped.emoji
        )
        from (
          select r.emoji,
                 count(*)::integer as reaction_count,
                 bool_or(r.user_id = auth.uid()) as reacted_by_me
          from public.chat_message_reactions r
          where r.message_id = m.id
          group by r.emoji
        ) grouped
      ), '[]'::jsonb),
      m.pinned_at,
      m.pinned_by,
      m.edited_at,
      bot.bot_key
    from public.chat_messages m
    left join public.chat_messages reply
      on reply.id = m.reply_to_message_id and reply.room = m.room
    left join public.chat_profiles reply_profile on reply_profile.user_id = reply.user_id
    left join public.chat_bot_profiles reply_bot
      on reply.user_id is null
      and ((reply.nickname in ('⚙️ Systeembot', 'Systeembot') and reply_bot.bot_key = 'system')
        or (reply.nickname = 'Counting Bot' and reply_bot.bot_key = 'counting'))
    left join public.chat_profiles profile on profile.user_id = m.user_id
    left join public.chat_bot_profiles bot
      on m.user_id is null
      and ((m.nickname in ('⚙️ Systeembot', 'Systeembot') and bot.bot_key = 'system')
        or (m.nickname = 'Counting Bot' and bot.bot_key = 'counting'))
    left join public.chat_badge_preferences bp on bp.user_id = m.user_id
    left join lateral (
      select chosen.role_key, chosen.label, chosen.color, chosen.color_2, chosen.effect
      from (
        select
          'custom'::text as role_key,
          case
            when coalesce(r.permissions ->> 'badge_emoji', '') = '' then r.badge_label
            when r.permissions ->> 'badge_emoji' ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
              then ':yalsify_' || (r.permissions ->> 'badge_emoji') || ': ' || r.badge_label
            else (r.permissions ->> 'badge_emoji') || ' ' || r.badge_label
          end as label,
          r.badge_color as color,
          coalesce(r.permissions ->> 'badge_color_2', r.badge_color) as color_2,
          coalesce(r.permissions ->> 'badge_effect', 'solid') as effect,
          case when bp.badge_role = r.role_id::text then 0 else 1 end as priority,
          lower(r.name) as sort_key
        from public.chat_user_custom_roles ur
        join public.chat_custom_roles r on r.role_id = ur.role_id
        where ur.user_id = m.user_id
          and not coalesce(bp.use_verified_badge, false)
          and (
            bp.badge_role = r.role_id::text
            or (bp.badge_role is null and (
              not public.chat_is_owner()
              or not exists (select 1 from public.chat_owners o where o.user_id = m.user_id)
                and not exists (select 1 from public.chat_admins a where a.user_id = m.user_id)
                and not exists (select 1 from public.chat_moderators mod where mod.user_id = m.user_id)
            ))
          )
        union all
        select
          'owner',
          case when settings.badge_emoji is null then settings.badge_label
            else ':yalsify_' || settings.badge_emoji::text || ': ' || settings.badge_label
          end,
          settings.badge_color,
          settings.badge_color_2,
          settings.badge_effect,
          1,
          'owner'
        from public.chat_owner_badge_settings settings
        where not coalesce(bp.use_verified_badge, false)
          and settings.singleton
          and exists (select 1 from public.chat_owners o where o.user_id = m.user_id)
          and (bp.badge_role = 'owner' or bp.badge_role is null)
        union all
        select 'admin', 'ADMIN', '#344256', '#344256', 'solid', 2, 'admin'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_admins a where a.user_id = m.user_id)
          and (bp.badge_role = 'admin' or bp.badge_role is null)
        union all
        select 'moderator', 'MOD', '#267454', '#267454', 'solid', 3, 'moderator'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_moderators mod where mod.user_id = m.user_id)
          and (bp.badge_role = 'moderator' or (bp.badge_role is null and not exists (
            select 1 from public.chat_owners o where o.user_id = m.user_id
          ) and not exists (
            select 1 from public.chat_admins a where a.user_id = m.user_id
          )))
        order by 6, 7
        limit 1
      ) chosen
    ) badge on true
    where m.room = p_room
    order by m.created_at desc
    limit 100;
end;
$$;

revoke all on function public.chat_sync_profile_nickname_to_messages() from public, anon, authenticated;
revoke all on function public.chat_save_own_name(text) from public, anon;
revoke all on function public.chat_set_own_avatar(text) from public, anon;
revoke all on function public.chat_set_verified_badge(boolean) from public, anon;
revoke all on function public.chat_validate_nickname(text, text) from public, anon;
revoke all on function public.chat_get_name_settings() from public, anon;
revoke all on function public.chat_list_messages(text) from public, anon;
grant execute on function public.chat_save_own_name(text) to authenticated;
grant execute on function public.chat_set_own_avatar(text) to authenticated;
grant execute on function public.chat_set_verified_badge(boolean) to authenticated;
grant execute on function public.chat_validate_nickname(text, text) to authenticated;
grant execute on function public.chat_get_name_settings() to authenticated;
grant execute on function public.chat_list_messages(text) to authenticated;

create or replace function public.chat_set_message_pin(p_message_id uuid, p_pinned boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare message_room text;
begin
  if auth.uid() is null or not public.chat_is_admin() then
    raise exception 'Alleen owners en admins kunnen berichten vastmaken.';
  end if;
  if p_message_id is null or p_pinned is null then
    raise exception 'Ongeldig bericht of ongeldige vastmaakactie.';
  end if;
  select m.room into message_room
  from public.chat_messages m
  where m.id = p_message_id;
  if message_room is null then
    raise exception 'Dit bericht bestaat niet meer.';
  end if;
  if not public.chat_can_access_room(message_room) then
    raise exception 'Je hebt geen toegang tot de ruimte van dit bericht.';
  end if;
  update public.chat_messages
  set pinned_at = case when p_pinned then now() else null end,
      pinned_by = case when p_pinned then auth.uid() else null end
  where id = p_message_id;
end;
$$;

create or replace function public.chat_list_pinned_messages(p_room text)
returns table (
  id uuid,
  nickname text,
  content text,
  pinned_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om vastgemaakte berichten te bekijken.';
  end if;
  if p_room is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;
  return query
    select m.id, coalesce(p.nickname, m.nickname), m.content, m.pinned_at
    from public.chat_messages m
    left join public.chat_profiles p on p.user_id = m.user_id
    where m.room = p_room and m.pinned_at is not null
    order by m.pinned_at desc
    limit 10;
end;
$$;

revoke all on function public.chat_set_message_pin(uuid, boolean) from public, anon;
revoke all on function public.chat_list_pinned_messages(text) from public, anon;
grant execute on function public.chat_set_message_pin(uuid, boolean) to authenticated;
grant execute on function public.chat_list_pinned_messages(text) to authenticated;

create or replace function public.chat_send_message_with_reply(
  p_room text,
  p_nickname text,
  p_content text,
  p_reply_to_message_id uuid
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_message_id uuid;
begin
  if p_reply_to_message_id is not null and not exists (
    select 1
    from public.chat_messages m
    where m.id = p_reply_to_message_id
      and m.room = p_room
      and public.chat_can_access_room(m.room)
  ) then
    raise exception 'Het bericht waarop je wilt antwoorden is niet meer beschikbaar.';
  end if;

  new_message_id := public.chat_send_message(p_room, p_nickname, p_content);
  if new_message_id is null then return null; end if;

  if p_reply_to_message_id is not null then
    update public.chat_messages
    set reply_to_message_id = p_reply_to_message_id
    where id = new_message_id and user_id = auth.uid();
  end if;
  return new_message_id;
end;
$$;

create or replace function public.chat_edit_own_message(p_message_id uuid, p_content text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  message_room text;
  target_nickname text;
  previous_content text;
  clean_content text := btrim(p_content);
  restriction_reason text;
  blocked_word text;
  normalized_content text;
  normalized_word text;
  word_pattern text;
  word_position integer;
begin
  if current_user_id is null then raise exception 'Log in om berichten te bewerken.'; end if;
  if p_message_id is null then raise exception 'Het bericht kon niet worden bepaald.'; end if;
  if clean_content is null or char_length(clean_content) not between 1 and 1000 then
    raise exception 'Een bericht moet 1 tot 1000 tekens lang zijn.';
  end if;
  select m.room, m.nickname, m.content
    into message_room, target_nickname, previous_content
  from public.chat_messages m
  where m.id = p_message_id
  for update;
  if not found then raise exception 'Dit bericht bestaat niet meer.'; end if;
  if not exists (
    select 1 from public.chat_messages m
    where m.id = p_message_id and m.user_id = current_user_id
  ) then
    raise exception 'Je kunt alleen je eigen berichten bewerken.';
  end if;
  if not public.chat_can_access_room(message_room) then
    raise exception 'Je hebt geen toegang meer tot de ruimte van dit bericht.';
  end if;
  select b.reason into restriction_reason
  from public.chat_bans b where b.user_id = current_user_id;
  if found then
    raise exception 'Dit account is geblokkeerd voor de chat. Reden: %',
      coalesce(nullif(restriction_reason, ''), 'Niet opgegeven');
  end if;
  if clean_content ~* '(^|[^[:alnum:]_@.-])((https?://|www[.])[^[:space:]]+|[[:alnum:]][[:alnum:].-]*[.][[:alpha:]]{2,}([/:?#][^[:space:]]*)?|[0-9]{1,3}([.][0-9]{1,3}){3}(:[0-9]{1,5})?(/[^[:space:]]*)?)' then
    raise exception 'Links delen is niet toegestaan in de chat.';
  end if;
  delete from public.chat_mutes
  where user_id = current_user_id and expires_at <= now();
  select m.reason into restriction_reason
  from public.chat_mutes m
  where m.user_id = current_user_id and m.expires_at > now();
  if found then
    raise exception 'Je account is tijdelijk gedempt in de chat. Reden: %',
      coalesce(nullif(restriction_reason, ''), 'Niet opgegeven');
  end if;

  normalized_content := regexp_replace(
    translate(lower(clean_content), '013457@$!|', 'oieastasii'),
    '(.)\1+',
    '\1',
    'g'
  );
  for blocked_word in
    select w.word
    from public.chat_blocked_words w
    where not exists (
      select 1 from public.chat_unblocked_words u where u.word = w.word
    )
    order by char_length(w.word) desc
  loop
    normalized_word := regexp_replace(
      translate(lower(blocked_word), '013457@$!|', 'oieastasii'),
      '(.)\1+',
      '\1',
      'g'
    );
    word_pattern := '';
    for word_position in 1..char_length(normalized_word) loop
      if word_position > 1 then word_pattern := word_pattern || '[^[:alnum:]]*'; end if;
      word_pattern := word_pattern || substr(normalized_word, word_position, 1);
    end loop;
    if normalized_content ~* ('(^|[^[:alnum:]_])' || word_pattern || '([^[:alnum:]_]|$)') then
      exit;
    end if;
    blocked_word := null;
  end loop;
  if blocked_word is not null then
    insert into public.chat_blocked_word_attempts (user_id, nickname, room, matched_word)
    values (current_user_id, target_nickname, message_room, blocked_word);
    return false;
  end if;

  update public.chat_messages
  set content = clean_content,
      edited_at = now()
  where id = p_message_id and user_id = current_user_id;
  insert into public.chat_moderation_logs (
    action, actor_user_id, target_user_id, target_nickname,
    message_content, previous_message_content
  )
  values (
    'edit', current_user_id, current_user_id, target_nickname,
    clean_content, previous_content
  );
  return true;
end;
$$;

create or replace function public.chat_toggle_message_reaction(
  p_message_id uuid,
  p_emoji text
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  message_room text;
  inserted_rows integer;
  active_mute_reason text;
begin
  if auth.uid() is null then raise exception 'Log in om op berichten te reageren.'; end if;
  if p_emoji is null or btrim(p_emoji) = '' or char_length(p_emoji) > 16 then
    raise exception 'Kies een geldige emoji-reactie.';
  end if;
  if public.chat_is_banned() then raise exception 'Dit account heeft geen toegang tot de chat.'; end if;

  select m.room into message_room
  from public.chat_messages m
  where m.id = p_message_id;
  if not found or not public.chat_can_access_room(message_room) then
    raise exception 'Dit bericht bestaat niet meer of je hebt geen toegang.';
  end if;

  delete from public.chat_mutes
  where user_id = auth.uid() and expires_at <= now();
  select m.reason into active_mute_reason
  from public.chat_mutes m
  where m.user_id = auth.uid() and m.expires_at > now();
  if found then
    raise exception 'Je account is tijdelijk gedempt in de chat. Reden: %',
      coalesce(nullif(active_mute_reason, ''), 'Niet opgegeven');
  end if;

  insert into public.chat_message_reactions (message_id, user_id, emoji)
  values (p_message_id, auth.uid(), p_emoji)
  on conflict do nothing;
  get diagnostics inserted_rows = row_count;
  if inserted_rows = 0 then
    delete from public.chat_message_reactions
    where message_id = p_message_id and user_id = auth.uid() and emoji = p_emoji;
  end if;
end;
$$;

revoke all on function public.chat_send_message_with_reply(text, text, text, uuid) from public, anon;
revoke all on function public.chat_edit_own_message(uuid, text) from public, anon;
revoke all on function public.chat_toggle_message_reaction(uuid, text) from public, anon;
grant execute on function public.chat_send_message_with_reply(text, text, text, uuid) to authenticated;
grant execute on function public.chat_edit_own_message(uuid, text) to authenticated;
grant execute on function public.chat_toggle_message_reaction(uuid, text) to authenticated;

create table if not exists public.chat_rules (
  singleton boolean primary key default true check (singleton),
  rules text not null check (char_length(btrim(rules)) between 1 and 5000),
  updated_at timestamptz not null default now()
);

insert into public.chat_rules (singleton, rules)
values (true, 'Behandel anderen met respect. Deel geen persoonlijke gegevens en plaats geen ongepaste inhoud.')
on conflict (singleton) do nothing;

alter table public.chat_bans add column if not exists reason text not null default '';
alter table public.chat_mutes add column if not exists reason text not null default '';
alter table public.chat_moderation_logs add column if not exists reason text;
alter table public.chat_moderation_logs add column if not exists previous_message_content text;
alter table public.chat_moderation_logs
  drop constraint if exists chat_moderation_logs_action_check;
alter table public.chat_moderation_logs
  add constraint chat_moderation_logs_action_check
  check (action in ('ban', 'unban', 'mute', 'unmute', 'delete', 'edit', 'theme_create'));

revoke all on public.chat_rules from public, anon, authenticated;

create or replace function public.chat_get_name_settings()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Log in om je chatnaam te bekijken.'; end if;
  return jsonb_build_object(
    'nickname', (select p.nickname from public.chat_profiles p where p.user_id = auth.uid()),
    'avatar_path', (select p.avatar_path from public.chat_profiles p where p.user_id = auth.uid()),
    'show_verified_badge', coalesce((
      select b.use_verified_badge from public.chat_badge_preferences b where b.user_id = auth.uid()
    ), false),
    'can_change_name', coalesce((
      select n.can_change_name from public.chat_name_settings n where n.user_id = auth.uid()
    ), true),
    'chat_rules', (select r.rules from public.chat_rules r where r.singleton),
    'can_set_status', coalesce((
      select p.can_set_status from public.chat_profile_permissions p where p.user_id = auth.uid()
    ), true),
    'can_set_avatar', coalesce((
      select p.can_set_avatar from public.chat_profile_permissions p where p.user_id = auth.uid()
    ), true),
    'is_muted', exists (
      select 1 from public.chat_mutes m where m.user_id = auth.uid() and m.expires_at > now()
    ),
    'mute_reason', (
      select m.reason from public.chat_mutes m where m.user_id = auth.uid() and m.expires_at > now()
    ),
    'mute_expires_at', (
      select m.expires_at from public.chat_mutes m where m.user_id = auth.uid() and m.expires_at > now()
    ),
    'ban_reason', (select b.reason from public.chat_bans b where b.user_id = auth.uid())
  );
end;
$$;

create or replace function public.chat_save_rules(p_rules text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare clean_rules text := btrim(p_rules);
begin
  if not public.chat_has_permission('manage_chat_rules') then raise exception 'Je hebt geen rechten om de chatregels te wijzigen.'; end if;
  if clean_rules is null or char_length(clean_rules) not between 1 and 5000 then
    raise exception 'De chatregels moeten 1 tot 5000 tekens lang zijn.';
  end if;
  insert into public.chat_rules (singleton, rules, updated_at)
  values (true, clean_rules, now())
  on conflict (singleton) do update set rules = excluded.rules, updated_at = now();
  return clean_rules;
end;
$$;

drop function if exists public.chat_ban_user(uuid);
create or replace function public.chat_ban_user(p_user_id uuid, p_reason text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_nickname text;
  clean_reason text := btrim(p_reason);
begin
  if not public.chat_has_permission('manage_bans') then raise exception 'Je mag geen gebruikers bannen.'; end if;
  if p_user_id is null or p_user_id = auth.uid() then raise exception 'Ongeldige chatgebruiker.'; end if;
  if exists (select 1 from public.chat_admins where user_id = p_user_id)
     or exists (select 1 from public.chat_owners where user_id = p_user_id) then
    raise exception 'Een beheeraccount kan niet worden geband.';
  end if;
  if clean_reason is null or char_length(clean_reason) not between 1 and 500 then
    raise exception 'Een banreden moet 1 tot 500 tekens lang zijn.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  insert into public.chat_bans (user_id, banned_by, reason)
  values (p_user_id, auth.uid(), clean_reason)
  on conflict (user_id) do update set banned_by = excluded.banned_by, reason = excluded.reason, created_at = now();
  insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, reason)
  values ('ban', auth.uid(), p_user_id, target_nickname, clean_reason);
end;
$$;

drop function if exists public.chat_mute_user(uuid, integer);
create or replace function public.chat_mute_user(p_user_id uuid, p_minutes integer, p_reason text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_nickname text;
  clean_reason text := btrim(p_reason);
begin
  if not public.chat_has_permission('moderate_chat') then raise exception 'Je mag geen gebruikers dempen.'; end if;
  if p_user_id is null or p_user_id = auth.uid()
     or exists (select 1 from public.chat_admins where user_id = p_user_id)
     or exists (select 1 from public.chat_owners where user_id = p_user_id) then
    raise exception 'Ongeldige chatgebruiker.';
  end if;
  if p_minutes is null or p_minutes not between 1 and 10080 then raise exception 'Een demping moet 1 minuut tot 7 dagen duren.'; end if;
  if clean_reason is null or char_length(clean_reason) not between 1 and 500 then
    raise exception 'Een dempingsreden moet 1 tot 500 tekens lang zijn.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  insert into public.chat_mutes (user_id, muted_by, expires_at, reason)
  values (p_user_id, auth.uid(), now() + make_interval(mins => p_minutes), clean_reason)
  on conflict (user_id) do update
    set muted_by = excluded.muted_by,
        expires_at = excluded.expires_at,
        reason = excluded.reason,
        created_at = now();
  insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname, reason)
  values ('mute', auth.uid(), p_user_id, target_nickname, clean_reason);
end;
$$;

create or replace function public.chat_list_mutes()
returns table (user_id uuid, nickname text, expires_at timestamptz)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag gedempte gebruikers niet bekijken.';
  end if;
  return query
    select m.user_id,
           coalesce(p.nickname, (
             select cm.nickname from public.chat_messages cm
             where cm.user_id = m.user_id order by cm.created_at desc limit 1
           ), 'Onbekende gebruiker'),
           m.expires_at
    from public.chat_mutes m
    left join public.chat_profiles p on p.user_id = m.user_id
    where m.expires_at > now()
    order by m.expires_at, lower(coalesce(p.nickname, ''));
end;
$$;

create or replace function public.chat_unmute_user(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_nickname text;
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag gebruikers niet ontdempen.';
  end if;
  if p_user_id is null or p_user_id = auth.uid() then
    raise exception 'Ongeldige chatgebruiker.';
  end if;
  select coalesce(
    (select p.nickname from public.chat_profiles p where p.user_id = p_user_id),
    (select m.nickname from public.chat_messages m where m.user_id = p_user_id order by m.created_at desc limit 1),
    'Onbekende gebruiker'
  ) into target_nickname;
  delete from public.chat_mutes where user_id = p_user_id and expires_at > now();
  if found then
    insert into public.chat_moderation_logs (action, actor_user_id, target_user_id, target_nickname)
    values ('unmute', auth.uid(), p_user_id, target_nickname);
  else
    raise exception 'Deze gebruiker is niet actief gedempt.';
  end if;
end;
$$;

drop function if exists public.chat_list_moderation_logs();
create function public.chat_list_moderation_logs()
returns table (
  id bigint,
  action text,
  actor_user_id uuid,
  target_user_id uuid,
  target_nickname text,
  message_content text,
  previous_message_content text,
  created_at timestamptz,
  reason text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('moderate_chat') then
    raise exception 'Je mag het moderatielogboek niet bekijken.';
  end if;
  return query
    select l.id, l.action, l.actor_user_id, l.target_user_id,
           l.target_nickname, l.message_content, l.previous_message_content,
           l.created_at, l.reason
    from public.chat_moderation_logs l
    order by l.created_at desc
    limit 200;
end;
$$;

revoke all on function public.chat_get_name_settings() from public, anon;
revoke all on function public.chat_save_rules(text) from public, anon;
revoke all on function public.chat_ban_user(uuid, text) from public, anon;
revoke all on function public.chat_mute_user(uuid, integer, text) from public, anon;
revoke all on function public.chat_list_mutes() from public, anon;
revoke all on function public.chat_unmute_user(uuid) from public, anon;
revoke all on function public.chat_list_moderation_logs() from public, anon;
grant execute on function public.chat_get_name_settings() to authenticated;
grant execute on function public.chat_save_rules(text) to authenticated;
grant execute on function public.chat_ban_user(uuid, text) to authenticated;
grant execute on function public.chat_mute_user(uuid, integer, text) to authenticated;
grant execute on function public.chat_list_mutes() to authenticated;
grant execute on function public.chat_unmute_user(uuid) to authenticated;
grant execute on function public.chat_list_moderation_logs() to authenticated;

create table if not exists public.chat_mention_notifications (
  message_id uuid not null references public.chat_messages(id) on delete cascade,
  recipient_user_id uuid not null references auth.users(id) on delete cascade,
  room text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz,
  primary key (message_id, recipient_user_id)
);

create index if not exists chat_mention_notifications_unread_idx
  on public.chat_mention_notifications (recipient_user_id, created_at desc)
  where read_at is null;

alter table public.chat_mention_notifications enable row level security;
revoke all on public.chat_mention_notifications from public, anon, authenticated;

create or replace function public.chat_user_can_read_room(p_user_id uuid, p_room text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when p_room in ('algemeen', 'counting') then true
    when p_room = 'mod' then
      exists (select 1 from public.chat_owners o where o.user_id = p_user_id)
      or exists (select 1 from public.chat_admins a where a.user_id = p_user_id)
      or exists (select 1 from public.chat_moderators m where m.user_id = p_user_id)
      or exists (
        select 1 from public.chat_user_custom_roles ur
        join public.chat_custom_roles r on r.role_id = ur.role_id
        where ur.user_id = p_user_id and r.permissions ->> 'access_mod_chat' = 'true'
      )
    else exists (
      select 1 from public.chat_role_rooms rr
      where rr.room_id::text = p_room
        and (
          exists (select 1 from public.chat_owners o where o.user_id = p_user_id)
          or exists (
            select 1 from public.chat_user_custom_roles ur
            where ur.user_id = p_user_id and ur.role_id = rr.role_id
          )
        )
    )
  end;
$$;

create or replace function public.chat_notify_mentions()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  candidate record;
  mention_text text;
  mention_at integer;
  following_character text;
begin
  if new.user_id is null then return new; end if;

  for candidate in
    select p.user_id, p.nickname as label
    from public.chat_profiles p
    where p.user_id <> new.user_id
      and public.chat_user_can_read_room(p.user_id, new.room)
  loop
    mention_text := '@' || candidate.label;
    mention_at := strpos(lower(new.content), lower(mention_text));
    if mention_at > 0 then
      following_character := substring(new.content from mention_at + char_length(mention_text) for 1);
      if following_character = '' or following_character !~ '[[:alnum:]_]' then
        insert into public.chat_mention_notifications (message_id, recipient_user_id, room)
        values (new.id, candidate.user_id, new.room)
        on conflict do nothing;
      end if;
    end if;
  end loop;

  for candidate in
    select recipients.user_id, roles.label
    from (
      select 'Owner'::text as label, o.user_id
      from public.chat_owners o
      union all
      select 'Admin', a.user_id from public.chat_admins a
      union all
      select 'Mod', m.user_id from public.chat_moderators m
      union all
      select r.name, ur.user_id
      from public.chat_user_custom_roles ur
      join public.chat_custom_roles r on r.role_id = ur.role_id
      where lower(r.name) not in ('lid', 'member')
    ) recipients
    join (select distinct label from (
      select 'Owner'::text as label
      union all select 'Admin'
      union all select 'Mod'
      union all select r.name
      from public.chat_custom_roles r
      where lower(r.name) not in ('lid', 'member')
    ) role_labels) roles on roles.label = recipients.label
    where recipients.user_id <> new.user_id
      and public.chat_user_can_read_room(recipients.user_id, new.room)
  loop
    mention_text := '@&' || candidate.label;
    mention_at := strpos(lower(new.content), lower(mention_text));
    if mention_at > 0 then
      following_character := substring(new.content from mention_at + char_length(mention_text) for 1);
      if following_character = '' or following_character !~ '[[:alnum:]_]' then
        insert into public.chat_mention_notifications (message_id, recipient_user_id, room)
        values (new.id, candidate.user_id, new.room)
        on conflict do nothing;
      end if;
    end if;
  end loop;
  return new;
end;
$$;

drop trigger if exists chat_notify_mentions_after_insert on public.chat_messages;
create trigger chat_notify_mentions_after_insert
after insert on public.chat_messages
for each row execute function public.chat_notify_mentions();

create or replace function public.chat_list_mention_options()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om vermeldingen te gebruiken.';
  end if;
  return coalesce((
    select jsonb_agg(item order by kind_order, lower(label))
    from (
      select jsonb_build_object('kind', 'user', 'id', p.user_id, 'label', p.nickname) as item,
             'user'::text as kind_order, p.nickname as label
      from public.chat_profiles p
      union all
      select jsonb_build_object('kind', 'role', 'id', 'owner', 'label', 'Owner'), 'role', 'Owner'
      where exists (select 1 from public.chat_owners)
      union all
      select jsonb_build_object('kind', 'role', 'id', 'admin', 'label', 'Admin'), 'role', 'Admin'
      where exists (select 1 from public.chat_admins)
      union all
      select jsonb_build_object('kind', 'role', 'id', 'moderator', 'label', 'Mod'), 'role', 'Mod'
      where exists (select 1 from public.chat_moderators)
      union all
      select jsonb_build_object('kind', 'role', 'id', r.role_id, 'label', r.name), 'role', r.name
      from public.chat_custom_roles r
      where lower(r.name) not in ('lid', 'member')
        and exists (select 1 from public.chat_user_custom_roles ur where ur.role_id = r.role_id)
    ) mention_options
  ), '[]'::jsonb);
end;
$$;

create or replace function public.chat_unread_mention_count()
returns integer
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then return 0; end if;
  return (
    select count(*)::integer
    from public.chat_mention_notifications n
    where n.recipient_user_id = auth.uid() and n.read_at is null
  );
end;
$$;

create or replace function public.chat_mark_mentions_read()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Log in om vermeldingen te openen.'; end if;
  update public.chat_mention_notifications
  set read_at = now()
  where recipient_user_id = auth.uid() and read_at is null;
end;
$$;

revoke all on function public.chat_user_can_read_room(uuid, text) from public, anon, authenticated;
revoke all on function public.chat_notify_mentions() from public, anon, authenticated;
revoke all on function public.chat_list_mention_options() from public, anon;
revoke all on function public.chat_unread_mention_count() from public, anon;
revoke all on function public.chat_mark_mentions_read() from public, anon;
grant execute on function public.chat_list_mention_options() to authenticated;
grant execute on function public.chat_unread_mention_count() to authenticated;
grant execute on function public.chat_mark_mentions_read() to authenticated;

create or replace function public.chat_get_public_profile(p_user_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  profile_data jsonb;
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om chatprofielen te bekijken.';
  end if;
  if p_user_id is null then raise exception 'Dit account bestaat niet.'; end if;

  select jsonb_build_object(
    'user_id', u.id,
    'nickname', coalesce(p.nickname, 'Gebruiker'),
    'avatar_path', p.avatar_path,
    'status', coalesce(p.status, ''),
    'bio', coalesce(p.bio, ''),
    'profile_color', coalesce(p.profile_color, '#315fbd'),
    'profile_background_color', coalesce(p.profile_background_color, '#ffffff'),
    'font_family', coalesce(p.font_family, 'system'),
    'is_owner', exists (select 1 from public.chat_owners o where o.user_id = u.id),
    'owner_badge', (
      select jsonb_build_object(
        'badge_label', settings.badge_label,
        'badge_color', settings.badge_color,
        'badge_color_2', settings.badge_color_2,
        'badge_effect', settings.badge_effect,
        'badge_emoji', settings.badge_emoji::text
      )
      from public.chat_owner_badge_settings settings
      where settings.singleton
    ),
    'is_admin', exists (select 1 from public.chat_admins a where a.user_id = u.id),
    'is_moderator', exists (select 1 from public.chat_moderators m where m.user_id = u.id),
    'roles', coalesce((
      select jsonb_agg(jsonb_build_object(
        'role_id', r.role_id,
        'name', r.name,
        'badge_label', r.badge_label,
        'badge_color', r.badge_color,
        'permissions', jsonb_build_object(
          'badge_emoji', r.permissions -> 'badge_emoji',
          'badge_color_2', r.permissions -> 'badge_color_2',
          'badge_effect', r.permissions -> 'badge_effect'
        )
      ) order by lower(r.name))
      from public.chat_user_custom_roles ur
      join public.chat_custom_roles r on r.role_id = ur.role_id
      where ur.user_id = u.id
    ), '[]'::jsonb)
  ) into profile_data
  from auth.users u
  left join public.chat_profiles p on p.user_id = u.id
  where u.id = p_user_id;

  if profile_data is null then raise exception 'Dit account bestaat niet.'; end if;
  return profile_data;
end;
$$;

drop function if exists public.chat_save_own_public_profile(text, text, text);
drop function if exists public.chat_save_own_public_profile(text, text, text, text);
drop function if exists public.chat_save_own_public_profile(text, text, text, text, text);
create or replace function public.chat_save_own_public_profile(
  p_status text,
  p_profile_color text,
  p_profile_background_color text,
  p_font_family text,
  p_bio text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  clean_status text := btrim(coalesce(p_status, ''));
  clean_color text := lower(coalesce(p_profile_color, ''));
  clean_background_color text := lower(coalesce(p_profile_background_color, ''));
  clean_font_family text := lower(coalesce(p_font_family, ''));
  clean_bio text := btrim(coalesce(p_bio, ''));
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om je profiel te wijzigen.';
  end if;
  if char_length(clean_status) > 48 then
    raise exception 'Je status mag maximaal 48 tekens zijn.';
  end if;
  if char_length(clean_bio) > 500 then
    raise exception 'Je bio mag maximaal 500 tekens zijn.';
  end if;
  if clean_color !~ '^#[0-9a-f]{6}$' or clean_background_color !~ '^#[0-9a-f]{6}$' then
    raise exception 'Kies een geldige profielkleur.';
  end if;
  if clean_font_family not in ('system', 'arial', 'georgia', 'verdana', 'trebuchet', 'monospace') then
    raise exception 'Kies een geldig lettertype.';
  end if;
  if not exists (select 1 from public.chat_profiles p where p.user_id = auth.uid()) then
    raise exception 'Sla eerst je chatnaam op voordat je je profiel wijzigt.';
  end if;
  if not coalesce((
    select p.can_set_status from public.chat_profile_permissions p where p.user_id = auth.uid()
  ), true) and exists (
    select 1 from public.chat_profiles p
    where p.user_id = auth.uid() and p.status is distinct from clean_status
  ) then
    raise exception 'Een beheerder heeft wijzigen van je status geblokkeerd.';
  end if;
  update public.chat_profiles
  set status = clean_status,
      bio = clean_bio,
      profile_color = clean_color,
      profile_background_color = clean_background_color,
      font_family = clean_font_family,
      updated_at = now()
  where user_id = auth.uid();
  if not found then raise exception 'Sla eerst je chatnaam op voordat je je profiel wijzigt.'; end if;
  return public.chat_get_public_profile(auth.uid());
end;
$$;

revoke all on function public.chat_get_public_profile(uuid) from public, anon;
revoke all on function public.chat_save_own_public_profile(text, text, text, text, text) from public, anon;
grant execute on function public.chat_get_public_profile(uuid) to authenticated;
grant execute on function public.chat_save_own_public_profile(text, text, text, text, text) to authenticated;

create table if not exists public.chat_room_presence (
  room text not null check (char_length(btrim(room)) between 1 and 40),
  user_id uuid not null references auth.users(id) on delete cascade,
  connection_id uuid not null,
  last_seen timestamptz not null default now(),
  primary key (room, user_id, connection_id)
);

create index if not exists chat_room_presence_last_seen_idx
  on public.chat_room_presence (last_seen);

alter table public.chat_room_presence enable row level security;
revoke all on public.chat_room_presence from public, anon, authenticated;

create or replace function public.chat_update_room_presence(p_room text, p_connection_id uuid)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  active_count integer;
begin
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om de chatstatus bij te werken.';
  end if;
  if p_room is null or p_connection_id is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;

  insert into public.chat_room_presence (room, user_id, connection_id, last_seen)
  values (p_room, auth.uid(), p_connection_id, now())
  on conflict (room, user_id, connection_id)
  do update set last_seen = excluded.last_seen;

  delete from public.chat_room_presence
  where last_seen < now() - interval '5 minutes';

  select count(distinct user_id)::integer into active_count
  from public.chat_room_presence
  where room = p_room and last_seen > now() - interval '60 seconds';
  return active_count;
end;
$$;

create or replace function public.chat_leave_room_presence(p_room text, p_connection_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'Log in om de chatstatus bij te werken.'; end if;
  if p_room is null or p_connection_id is null then raise exception 'Ongeldige chatverbinding.'; end if;
  delete from public.chat_room_presence
  where room = p_room and user_id = auth.uid() and connection_id = p_connection_id;
end;
$$;

revoke all on function public.chat_update_room_presence(text, uuid) from public, anon;
revoke all on function public.chat_leave_room_presence(text, uuid) from public, anon;
grant execute on function public.chat_update_room_presence(text, uuid) to authenticated;
grant execute on function public.chat_leave_room_presence(text, uuid) to authenticated;

create table if not exists public.chat_counting_state (
  game_id boolean primary key default true check (game_id),
  current_number bigint not null default 0 check (current_number >= 0),
  last_player_user_id uuid references auth.users(id) on delete set null,
  last_player_nickname text,
  last_action text not null default 'start'
    check (last_action in ('start', 'counted', 'wrong', 'repeat')),
  last_actor_nickname text,
  updated_at timestamptz not null default now()
);

insert into public.chat_counting_state (game_id)
values (true)
on conflict (game_id) do nothing;

alter table public.chat_counting_state enable row level security;
revoke all on public.chat_counting_state from public, anon, authenticated;

create or replace function public.chat_counting_state()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  state jsonb;
begin
  if current_user_id is null then raise exception 'Log in om Counting te spelen.'; end if;
  if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;
  if not exists (select 1 from public.chat_profiles p where p.user_id = current_user_id) then
    raise exception 'Sla eerst je chatnaam op voordat je Counting speelt.';
  end if;

  select to_jsonb(s) into state
  from public.chat_counting_state s
  where s.game_id = true;
  if state is null then raise exception 'De Counting-status ontbreekt op de server.'; end if;
  return state;
end;
$$;

create or replace function public.chat_counting_submit(p_number bigint)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_user_id uuid := auth.uid();
  active_nickname text;
  state public.chat_counting_state%rowtype;
  action_result text;
  player_message_id uuid;
begin
  if current_user_id is null then raise exception 'Log in om Counting te spelen.'; end if;
  if public.chat_is_banned() then raise exception 'Dit account is geblokkeerd voor de chat.'; end if;
  if p_number is null or p_number < 1 or p_number > 9007199254740991 then
    raise exception 'Vul een geldig positief heel getal in.';
  end if;

  select p.nickname into active_nickname
  from public.chat_profiles p
  where p.user_id = current_user_id;
  if active_nickname is null then
    raise exception 'Sla eerst je chatnaam op voordat je Counting speelt.';
  end if;

  delete from public.chat_mutes m
  where m.user_id = current_user_id and m.expires_at <= now();
  if exists (
    select 1 from public.chat_mutes m
    where m.user_id = current_user_id and m.expires_at > now()
  ) then
    raise exception 'Je account is tijdelijk gedempt en kan niet deelnemen aan Counting.';
  end if;

  insert into public.chat_counting_state (game_id)
  values (true)
  on conflict (game_id) do nothing;
  select s.* into state
  from public.chat_counting_state s
  where s.game_id = true
  for update;

  if state.last_player_user_id = current_user_id then
    action_result := 'repeat';
    update public.chat_counting_state
    set current_number = 0,
        last_player_user_id = null,
        last_player_nickname = null,
        last_action = action_result,
        last_actor_nickname = active_nickname,
        updated_at = now()
    where game_id = true
    returning * into state;
  elsif p_number <> state.current_number + 1 then
    action_result := 'wrong';
    update public.chat_counting_state
    set current_number = 0,
        last_player_user_id = null,
        last_player_nickname = null,
        last_action = action_result,
        last_actor_nickname = active_nickname,
        updated_at = now()
    where game_id = true
    returning * into state;
  else
    action_result := 'counted';
    update public.chat_counting_state
    set current_number = p_number,
        last_player_user_id = current_user_id,
        last_player_nickname = active_nickname,
        last_action = action_result,
        last_actor_nickname = active_nickname,
        updated_at = now()
    where game_id = true
    returning * into state;
  end if;

  insert into public.chat_messages (room, nickname, content, user_id, created_at)
  values ('counting', active_nickname, p_number::text, current_user_id, clock_timestamp())
  returning id into player_message_id;

  if action_result = 'counted' then
    insert into public.chat_message_reactions (message_id, user_id, emoji)
    values (player_message_id, current_user_id, '✅')
    on conflict (message_id, user_id, emoji) do nothing;
  else
    insert into public.chat_messages (room, nickname, content, user_id, created_at)
    values (
      'counting',
      'Counting Bot',
      case action_result
        when 'repeat' then format('🤖 %s ging twee keer na elkaar. De teller is teruggezet naar 0. Begin opnieuw bij 1.', active_nickname)
        else format('🤖 %s zei het verkeerde cijfer. De teller is teruggezet naar 0. Begin opnieuw bij 1.', active_nickname)
      end,
      null,
      clock_timestamp()
    );
  end if;

  return to_jsonb(state) || jsonb_build_object(
    'result', action_result,
    'message_id', player_message_id
  );
end;
$$;

revoke all on function public.chat_counting_state() from public, anon;
revoke all on function public.chat_counting_submit(bigint) from public, anon;
grant execute on function public.chat_counting_state() to authenticated;
grant execute on function public.chat_counting_submit(bigint) to authenticated;

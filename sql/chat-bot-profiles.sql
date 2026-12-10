create table if not exists public.chat_bot_profiles (
  bot_key text primary key check (bot_key in ('system', 'counting')),
  nickname text not null check (char_length(btrim(nickname)) between 1 and 24),
  avatar_path text,
  banner_path text,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

insert into public.chat_bot_profiles (bot_key, nickname)
values
  ('system', '⚙️ Systeembot'),
  ('counting', 'Counting Bot')
on conflict (bot_key) do nothing;

alter table public.chat_bot_profiles enable row level security;
revoke all on public.chat_bot_profiles from public, anon, authenticated;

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
  if auth.uid() is null or public.chat_is_banned() or not public.chat_is_owner() then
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
  if auth.uid() is null or public.chat_is_banned() or not public.chat_is_owner() then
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
  is_badge_hidden boolean,
  badge_label text,
  badge_color text,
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
  if auth.uid() is null or public.chat_is_banned() then
    raise exception 'Log in om de chat te gebruiken.';
  end if;
  if p_room is null or not public.chat_can_access_room(p_room) then
    raise exception 'Deze chatruimte bestaat niet of je hebt geen toegang.';
  end if;

  return query
    select m.id,
      m.room,
      coalesce(bot.nickname, profile.nickname, m.nickname),
      m.content,
      m.created_at,
      m.user_id,
      not coalesce(bp.hide_badge, false) and badge.role_key = 'admin',
      not coalesce(bp.hide_badge, false) and badge.role_key = 'moderator',
      not coalesce(bp.hide_badge, false) and badge.role_key = 'owner',
      coalesce(bp.hide_badge, false),
      badge.label,
      badge.color,
      coalesce(profile.avatar_path, bot.avatar_path),
      not coalesce(bp.hide_badge, false)
        and coalesce(bp.use_verified_badge, false)
        and exists (select 1 from public.chat_owners o where o.user_id = m.user_id),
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
      select chosen.role_key, chosen.label, chosen.color
      from (
        select
          'custom'::text as role_key,
          r.badge_label as label,
          r.badge_color as color,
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
        select 'owner', 'OWNER', '#9a651c', 1, 'owner'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_owners o where o.user_id = m.user_id)
          and (bp.badge_role = 'owner' or bp.badge_role is null)
        union all
        select 'admin', 'ADMIN', '#344256', 2, 'admin'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_admins a where a.user_id = m.user_id)
          and (bp.badge_role = 'admin' or bp.badge_role is null)
        union all
        select 'moderator', 'MOD', '#267454', 3, 'moderator'
        where not coalesce(bp.use_verified_badge, false)
          and exists (select 1 from public.chat_moderators mod where mod.user_id = m.user_id)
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
    limit 50;
end;
$$;

revoke all on function public.chat_list_messages(text) from public, anon;
grant execute on function public.chat_list_messages(text) to authenticated;

notify pgrst, 'reload schema';

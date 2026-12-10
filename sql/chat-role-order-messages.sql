-- Berichten tonen de badge en naamkleur van de hoogste rol (volgens Rollenvolgorde).
-- Vereist: chat-role-order.sql. Draai dit script één keer in de Supabase SQL Editor.
-- Wie zelf een badge heeft gekozen (badge-voorkeur) houdt die keuze.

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
          lpad(coalesce(ro.position, 99999)::text, 6, '0') || lower(r.name) as sort_key
        from public.chat_user_custom_roles ur
        join public.chat_custom_roles r on r.role_id = ur.role_id
        left join public.chat_role_order ro on ro.role_id = r.role_id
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
          '000000'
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

revoke all on function public.chat_list_messages(text) from public, anon;
grant execute on function public.chat_list_messages(text) to authenticated;

notify pgrst, 'reload schema';

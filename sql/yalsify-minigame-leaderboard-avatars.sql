-- Scorebord met profielfoto en doorklikbaar profiel. Draai eenmalig in Supabase > SQL Editor,
-- na yalsify-minigame-google-login.sql.
create or replace function public.yalsify_minigame_leaderboard_get(p_game text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
begin
  if p_game is null or p_game not in ('snake', 'flappy-bird', 'tetris', '2048', 'memory') then
    raise exception 'Kies een geldige minigame.';
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'name', top.player_name,
        'score', top.score,
        'playedAt', (extract(epoch from top.played_at) * 1000)::bigint,
        'userId', top.user_id,
        'avatarPath', top.avatar_path
      )
      order by
        case when p_game = 'memory' then top.score end asc,
        case when p_game <> 'memory' then top.score end desc,
        top.player_name asc
    ),
    '[]'::jsonb
  )
  into result
  from (
    select s.player_name, s.score, s.played_at, s.user_id, p.avatar_path
    from public.yalsify_minigame_scores as s
    left join public.chat_profiles as p on p.user_id = s.user_id
    where s.game = p_game
    order by
      case when p_game = 'memory' then s.score end asc,
      case when p_game <> 'memory' then s.score end desc,
      s.player_name asc
    limit 10
  ) as top;

  return result;
end;
$$;

notify pgrst, 'reload schema';

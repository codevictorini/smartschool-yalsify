-- Minigames: alleen met Google-login scores opslaan. Draai dit eenmalig in Supabase > SQL Editor,
-- nadat sql/yalsify-minigame-leaderboards.sql is uitgevoerd.

-- 1. Alle bestaande scores resetten.
delete from public.yalsify_minigame_scores;

-- 2. Elke score hoort bij een ingelogd account.
alter table public.yalsify_minigame_scores
  add column if not exists user_id uuid references auth.users(id) on delete cascade;
create unique index if not exists yalsify_minigame_scores_user_idx
  on public.yalsify_minigame_scores (game, user_id)
  where user_id is not null;

-- 3. Scores versturen kan alleen nog ingelogd; de naam komt van de chatnaam van het account.
create or replace function public.yalsify_minigame_leaderboard_submit(
  p_game text,
  p_player_name text,
  p_score bigint
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  profile_name text;
  normalized_name text;
begin
  if uid is null then
    raise exception 'Log in met Google om je score op te slaan.';
  end if;
  if p_game is null or p_game not in ('snake', 'flappy-bird', 'tetris', '2048', 'memory') then
    raise exception 'Kies een geldige minigame.';
  end if;

  select left(btrim(profile.nickname), 20)
    into profile_name
  from public.chat_profiles as profile
  where profile.user_id = uid;

  normalized_name := btrim(regexp_replace(coalesce(profile_name, p_player_name, ''), '[[:space:]]+', ' ', 'g'));
  normalized_name := left(normalized_name, 20);

  if char_length(normalized_name) not between 1 and 20 or normalized_name ~ '[[:cntrl:]]' then
    raise exception 'Je spelersnaam moet 1 tot 20 geldige tekens bevatten.';
  end if;
  if p_score is null or p_score < 0 or p_score > 1000000000 or (p_game = 'memory' and p_score = 0) then
    raise exception 'De score is ongeldig.';
  end if;
  if exists (
    select 1 from public.yalsify_minigame_bans as bans
    where bans.player_key = lower(normalized_name)
  ) then
    raise exception 'Deze spelersnaam is geblokkeerd voor minigames.';
  end if;
  if exists (
    select 1 from public.yalsify_minigame_scores as taken
    where taken.game = p_game
      and taken.player_key = lower(normalized_name)
      and taken.user_id is not null
      and taken.user_id <> uid
  ) then
    raise exception 'Deze spelersnaam wordt al door een ander account gebruikt.';
  end if;

  insert into public.yalsify_minigame_scores as current_score (game, player_name, score, played_at, user_id)
  values (p_game, normalized_name, p_score, clock_timestamp(), uid)
  on conflict (game, player_key) do update
  set player_name = excluded.player_name,
      score = excluded.score,
      played_at = excluded.played_at,
      user_id = coalesce(current_score.user_id, excluded.user_id)
  where (p_game = 'memory' and excluded.score < current_score.score)
     or (p_game <> 'memory' and excluded.score > current_score.score);

  return public.yalsify_minigame_leaderboard_get(p_game);
end;
$$;

revoke all on function public.yalsify_minigame_leaderboard_submit(text, text, bigint) from public, anon;
grant execute on function public.yalsify_minigame_leaderboard_submit(text, text, bigint) to authenticated;

notify pgrst, 'reload schema';

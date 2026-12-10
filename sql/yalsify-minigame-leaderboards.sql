create table if not exists public.yalsify_minigame_scores (
  game text not null check (game in ('snake', 'flappy-bird', 'tetris', '2048', 'memory')),
  player_name text not null check (char_length(player_name) between 1 and 20),
  player_key text generated always as (lower(player_name)) stored,
  score bigint not null check (score >= 0 and score <= 1000000000),
  played_at timestamptz not null default now(),
  primary key (game, player_key),
  check (player_name !~ '[[:cntrl:]]'),
  check (game <> 'memory' or score > 0)
);

alter table public.yalsify_minigame_scores
  drop constraint if exists yalsify_minigame_scores_game_check;
alter table public.yalsify_minigame_scores
  add constraint yalsify_minigame_scores_game_check
  check (game in ('snake', 'flappy-bird', 'tetris', '2048', 'memory'));

create table if not exists public.yalsify_minigame_bans (
  player_name text not null check (char_length(player_name) between 1 and 20),
  player_key text generated always as (lower(player_name)) stored primary key,
  banned_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  check (player_name !~ '[[:cntrl:]]')
);

alter table public.yalsify_minigame_scores enable row level security;
alter table public.yalsify_minigame_bans enable row level security;
revoke all on public.yalsify_minigame_scores from public, anon, authenticated;
revoke all on public.yalsify_minigame_bans from public, anon, authenticated;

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
        'name', scores.player_name,
        'score', scores.score,
        'playedAt', (extract(epoch from scores.played_at) * 1000)::bigint
      )
      order by
        case when p_game = 'memory' then scores.score end asc,
        case when p_game <> 'memory' then scores.score end desc,
        scores.player_name asc
    ),
    '[]'::jsonb
  )
  into result
  from (
    select player_name, score, played_at
    from public.yalsify_minigame_scores
    where game = p_game
    order by
      case when p_game = 'memory' then score end asc,
      case when p_game <> 'memory' then score end desc,
      player_name asc
    limit 10
  ) as scores;

  return result;
end;
$$;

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
  normalized_name text := btrim(regexp_replace(coalesce(p_player_name, ''), '[[:space:]]+', ' ', 'g'));
begin
  if p_game is null or p_game not in ('snake', 'flappy-bird', 'tetris', '2048', 'memory') then
    raise exception 'Kies een geldige minigame.';
  end if;
  if char_length(normalized_name) not between 1 and 20 or normalized_name ~ '[[:cntrl:]]' then
    raise exception 'Je spelersnaam moet 1 tot 20 geldige tekens bevatten.';
  end if;
  if p_score is null or p_score < 0 or p_score > 1000000000 or (p_game = 'memory' and p_score = 0) then
    raise exception 'De score is ongeldig.';
  end if;
  if exists (
    select 1
    from public.yalsify_minigame_bans as bans
    where bans.player_key = lower(normalized_name)
  ) then
    raise exception 'Deze spelersnaam is geblokkeerd voor minigames.';
  end if;

  insert into public.yalsify_minigame_scores as current_score (game, player_name, score, played_at)
  values (p_game, normalized_name, p_score, clock_timestamp())
  on conflict (game, player_key) do update
  set player_name = excluded.player_name,
      score = excluded.score,
      played_at = excluded.played_at
  where (p_game = 'memory' and excluded.score < current_score.score)
     or (p_game <> 'memory' and excluded.score > current_score.score);

  return public.yalsify_minigame_leaderboard_get(p_game);
end;
$$;

create or replace function public.yalsify_minigame_owner_tools_get(
  p_game text,
  p_player_name text
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  normalized_name text := btrim(regexp_replace(coalesce(p_player_name, ''), '[[:space:]]+', ' ', 'g'));
  current_score bigint;
begin
  if not public.chat_has_permission('manage_minigames') then
    raise exception 'Alleen owners of rollen met toegang tot het gamepaneel kunnen minigames beheren.';
  end if;
  if p_game is null or p_game not in ('snake', 'flappy-bird', 'tetris', '2048', 'memory') then
    raise exception 'Kies een geldige minigame.';
  end if;
  if char_length(normalized_name) > 20 or normalized_name ~ '[[:cntrl:]]' then
    raise exception 'De spelersnaam is ongeldig.';
  end if;

  if normalized_name <> '' then
    select scores.score
    into current_score
    from public.yalsify_minigame_scores as scores
    where scores.game = p_game
      and scores.player_key = lower(normalized_name);
  end if;

  return jsonb_build_object(
    'score', current_score,
    'bans', coalesce(
      (
        select jsonb_agg(jsonb_build_object('name', bans.player_name) order by lower(bans.player_name))
        from public.yalsify_minigame_bans as bans
      ),
      '[]'::jsonb
    )
  );
end;
$$;

create or replace function public.yalsify_minigame_owner_score_set(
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
  normalized_name text := btrim(regexp_replace(coalesce(p_player_name, ''), '[[:space:]]+', ' ', 'g'));
begin
  if not public.chat_has_permission('manage_minigames') then
    raise exception 'Alleen owners of rollen met toegang tot het gamepaneel kunnen scores aanpassen.';
  end if;
  if p_game is null or p_game not in ('snake', 'flappy-bird', 'tetris', '2048', 'memory') then
    raise exception 'Kies een geldige minigame.';
  end if;
  if char_length(normalized_name) not between 1 and 20 or normalized_name ~ '[[:cntrl:]]' then
    raise exception 'De spelersnaam moet 1 tot 20 geldige tekens bevatten.';
  end if;
  if p_score is null or p_score < 0 or p_score > 1000000000 or (p_game = 'memory' and p_score = 0) then
    raise exception 'De score is ongeldig.';
  end if;
  if exists (
    select 1
    from public.yalsify_minigame_bans as bans
    where bans.player_key = lower(normalized_name)
  ) then
    raise exception 'Deze spelersnaam is geblokkeerd voor minigames.';
  end if;

  insert into public.yalsify_minigame_scores as current_score (game, player_name, score, played_at)
  values (p_game, normalized_name, p_score, clock_timestamp())
  on conflict (game, player_key) do update
  set player_name = excluded.player_name,
      score = excluded.score,
      played_at = excluded.played_at;

  return jsonb_build_object('score', p_score);
end;
$$;

create or replace function public.yalsify_minigame_owner_ban_player(p_player_name text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_name text := btrim(regexp_replace(coalesce(p_player_name, ''), '[[:space:]]+', ' ', 'g'));
begin
  if not public.chat_has_permission('manage_minigames') then
    raise exception 'Alleen owners of rollen met toegang tot het gamepaneel kunnen spelers bannen.';
  end if;
  if char_length(normalized_name) not between 1 and 20 or normalized_name ~ '[[:cntrl:]]' then
    raise exception 'De spelersnaam moet 1 tot 20 geldige tekens bevatten.';
  end if;

  insert into public.yalsify_minigame_bans (player_name, banned_by)
  values (normalized_name, auth.uid())
  on conflict (player_key) do update
  set player_name = excluded.player_name,
      banned_by = excluded.banned_by,
      created_at = clock_timestamp();

  delete from public.yalsify_minigame_scores
  where player_key = lower(normalized_name);

  return true;
end;
$$;

create or replace function public.yalsify_minigame_owner_unban_player(p_player_name text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_name text := btrim(regexp_replace(coalesce(p_player_name, ''), '[[:space:]]+', ' ', 'g'));
begin
  if not public.chat_has_permission('manage_minigames') then
    raise exception 'Alleen owners of rollen met toegang tot het gamepaneel kunnen spelers unbannen.';
  end if;
  if char_length(normalized_name) not between 1 and 20 or normalized_name ~ '[[:cntrl:]]' then
    raise exception 'De spelersnaam moet 1 tot 20 geldige tekens bevatten.';
  end if;

  delete from public.yalsify_minigame_bans
  where player_key = lower(normalized_name);
  if not found then
    raise exception 'Deze spelersnaam is niet geblokkeerd.';
  end if;
  return true;
end;
$$;

revoke all on function public.yalsify_minigame_leaderboard_get(text) from public, anon, authenticated;
revoke all on function public.yalsify_minigame_leaderboard_submit(text, text, bigint) from public, anon, authenticated;
revoke all on function public.yalsify_minigame_owner_tools_get(text, text) from public, anon, authenticated;
revoke all on function public.yalsify_minigame_owner_score_set(text, text, bigint) from public, anon, authenticated;
revoke all on function public.yalsify_minigame_owner_ban_player(text) from public, anon, authenticated;
revoke all on function public.yalsify_minigame_owner_unban_player(text) from public, anon, authenticated;
grant execute on function public.yalsify_minigame_leaderboard_get(text) to anon, authenticated;
grant execute on function public.yalsify_minigame_leaderboard_submit(text, text, bigint) to anon, authenticated;
grant execute on function public.yalsify_minigame_owner_tools_get(text, text) to authenticated;
grant execute on function public.yalsify_minigame_owner_score_set(text, text, bigint) to authenticated;
grant execute on function public.yalsify_minigame_owner_ban_player(text) to authenticated;
grant execute on function public.yalsify_minigame_owner_unban_player(text) to authenticated;
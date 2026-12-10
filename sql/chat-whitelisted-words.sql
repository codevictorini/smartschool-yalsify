-- Whitelisted words: woorden die het chatfilter nooit mag blokkeren,
-- ook niet als ze een geblokkeerd woord bevatten (bijv. "assistent").
-- Draai dit script één keer in de Supabase SQL Editor.

create table if not exists public.chat_whitelisted_words (
  word text primary key check (word ~ '^[a-z0-9]{1,80}$'),
  created_at timestamptz not null default now()
);
alter table public.chat_whitelisted_words enable row level security;
revoke all on public.chat_whitelisted_words from public, anon, authenticated;

create or replace function public.chat_list_whitelisted_words()
returns table (word text)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_blocked_words') then
    raise exception 'Je hebt geen rechten om de whitelist te bekijken.';
  end if;
  return query select w.word from public.chat_whitelisted_words w order by w.word;
end;
$$;

create or replace function public.chat_add_whitelisted_word(p_word text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare normalized_word text := lower(btrim(p_word));
begin
  if not public.chat_has_permission('manage_blocked_words') then
    raise exception 'Je hebt geen rechten om de whitelist aan te passen.';
  end if;
  if normalized_word is null or normalized_word !~ '^[a-z0-9]{1,80}$' then
    raise exception 'Gebruik alleen letters en cijfers (1 tot 80 tekens).';
  end if;
  insert into public.chat_whitelisted_words (word) values (normalized_word) on conflict (word) do nothing;
end;
$$;

create or replace function public.chat_remove_whitelisted_word(p_word text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.chat_has_permission('manage_blocked_words') then
    raise exception 'Je hebt geen rechten om de whitelist aan te passen.';
  end if;
  delete from public.chat_whitelisted_words where word = lower(btrim(p_word));
end;
$$;

revoke all on function public.chat_list_whitelisted_words() from public, anon;
revoke all on function public.chat_add_whitelisted_word(text) from public, anon;
revoke all on function public.chat_remove_whitelisted_word(text) from public, anon;
grant execute on function public.chat_list_whitelisted_words() to authenticated;
grant execute on function public.chat_add_whitelisted_word(text) to authenticated;
grant execute on function public.chat_remove_whitelisted_word(text) to authenticated;

-- Het filter voor verhulde woorden slaat whitelisted woorden over.
create or replace function public.chat_find_disguised_blocked_word(p_content text)
returns text
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  normalized_content text := public.chat_normalize_filter_text(p_content);
  blocked_word text;
  normalized_word text;
  white_word text;
  word_pattern text;
  word_position integer;
  one_char text;
  pass integer;
begin
  if normalized_content = '' then return null; end if;
  for white_word in select w.word from public.chat_whitelisted_words w loop
    white_word := public.chat_normalize_filter_text(white_word);
    if white_word = '' then continue; end if;
    for pass in 1..2 loop
      normalized_content := regexp_replace(
        normalized_content,
        '(^|[^[:alnum:]_])' || white_word || '([^[:alnum:]_]|$)',
        '\1 \2',
        'gi'
      );
    end loop;
  end loop;
  for blocked_word in
    select w.word
    from public.chat_blocked_words w
    where not exists (select 1 from public.chat_unblocked_words u where u.word = w.word)
    order by char_length(w.word) desc
  loop
    normalized_word := public.chat_normalize_filter_text(blocked_word);
    if normalized_word = '' then continue; end if;
    word_pattern := '';
    for word_position in 1..char_length(normalized_word) loop
      one_char := substr(normalized_word, word_position, 1);
      if one_char ~ '[^[:alnum:]]' then one_char := '\' || one_char; end if;
      if word_position > 1 then word_pattern := word_pattern || '[^[:alnum:]]*'; end if;
      word_pattern := word_pattern || one_char;
    end loop;
    if normalized_content ~* ('(^|[^[:alnum:]_])' || word_pattern || '([^[:alnum:]_]|$)') then
      return blocked_word;
    end if;
    if char_length(regexp_replace(normalized_word, '[^[:alnum:]]', '', 'g')) >= 5 and exists (
      select 1
      from regexp_split_to_table(normalized_content, '\s+') as token
      where regexp_replace(regexp_replace(token, '[^[:alnum:]]', '', 'g'), '(.)\1+', '\1', 'g')
            like '%' || regexp_replace(normalized_word, '[^[:alnum:]]', '', 'g') || '%'
    ) then
      return blocked_word;
    end if;
  end loop;
  return null;
end;
$$;

revoke all on function public.chat_find_disguised_blocked_word(text) from public, anon, authenticated;

notify pgrst, 'reload schema';

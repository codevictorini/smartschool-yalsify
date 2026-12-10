-- "is aan het typen" voor de Yalsify-chat. Draai dit eenmalig in Supabase > SQL Editor.
create table if not exists public.chat_typing (
  room text not null check (char_length(btrim(room)) between 1 and 40),
  user_id uuid not null references auth.users(id) on delete cascade,
  typed_at timestamptz not null default now(),
  primary key (room, user_id)
);

alter table public.chat_typing enable row level security;
revoke all on public.chat_typing from public, anon, authenticated;

create or replace function public.chat_set_typing(p_room text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then return; end if;
  if p_room is null or not public.chat_can_access_room(p_room) then return; end if;
  insert into public.chat_typing (room, user_id, typed_at)
  values (p_room, auth.uid(), now())
  on conflict (room, user_id) do update set typed_at = excluded.typed_at;
  delete from public.chat_typing where typed_at < now() - interval '1 minute';
end;
$$;

create or replace function public.chat_get_typing(p_room text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or public.chat_is_banned() then return '[]'::jsonb; end if;
  if p_room is null or not public.chat_can_access_room(p_room) then return '[]'::jsonb; end if;
  return coalesce((
    select jsonb_agg(coalesce(p.nickname, 'Gebruiker') order by t.typed_at)
    from public.chat_typing t
    left join public.chat_profiles p on p.user_id = t.user_id
    where t.room = p_room
      and t.user_id <> auth.uid()
      and t.typed_at > now() - interval '5 seconds'
  ), '[]'::jsonb);
end;
$$;

revoke all on function public.chat_set_typing(text) from public, anon;
revoke all on function public.chat_get_typing(text) from public, anon;
grant execute on function public.chat_set_typing(text) to authenticated;
grant execute on function public.chat_get_typing(text) to authenticated;

notify pgrst, 'reload schema';

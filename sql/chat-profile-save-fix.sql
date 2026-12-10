-- Herstelt: Could not find the function public.chat_save_own_public_profile(...) in the schema cache
-- Werkt voor oude en nieuwe extensieversies (p_bio is optioneel).
-- Draai dit eenmalig in Supabase > SQL Editor.
alter table public.chat_profiles add column if not exists bio text not null default '';

drop function if exists public.chat_save_own_public_profile(text, text, text);
drop function if exists public.chat_save_own_public_profile(text, text, text, text);
drop function if exists public.chat_save_own_public_profile(text, text, text, text, text);
create or replace function public.chat_save_own_public_profile(
  p_status text,
  p_profile_color text,
  p_profile_background_color text,
  p_font_family text,
  p_bio text default null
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
      bio = case when p_bio is null then bio else clean_bio end,
      profile_color = clean_color,
      profile_background_color = clean_background_color,
      font_family = clean_font_family,
      updated_at = now()
  where user_id = auth.uid();
  if not found then raise exception 'Sla eerst je chatnaam op voordat je je profiel wijzigt.'; end if;
  return public.chat_get_public_profile(auth.uid());
end;
$$;

revoke all on function public.chat_save_own_public_profile(text, text, text, text, text) from public, anon;
grant execute on function public.chat_save_own_public_profile(text, text, text, text, text) to authenticated;

notify pgrst, 'reload schema';

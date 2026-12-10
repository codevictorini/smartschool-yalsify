-- Rol opslaan: accepteert alle machtigingen die de chat gebruikt (ook oudere databases).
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
    select 1 from jsonb_each(p_permissions) permission
    where (permission.key in ('badge_emoji', 'badge_effect', 'badge_color_2') and jsonb_typeof(permission.value) <> 'string')
       or (permission.key not in ('badge_emoji', 'badge_effect', 'badge_color_2') and jsonb_typeof(permission.value) <> 'boolean')
  ) then
    raise exception 'De rol bevat een ongeldige machtiging.';
  end if;
  if coalesce(p_permissions ->> 'badge_effect', 'solid') not in ('solid', 'gradient', 'rainbow')
     or coalesce(p_permissions ->> 'badge_color_2', '#ec4899') !~ '^#[0-9A-Fa-f]{6}$'
     or char_length(coalesce(p_permissions ->> 'badge_emoji', '')) > 36 then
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
grant execute on function public.chat_save_custom_role(uuid, text, text, text, jsonb) to authenticated;
notify pgrst, 'reload schema';

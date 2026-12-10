-- Zorgt dat de rollen Member, Admin en Moderator altijd aangepast kunnen worden (verwijderen blijft geblokkeerd).
-- Opslaan van rollen is al alleen voor de owner, dus extra controle hier is niet nodig.
create or replace function public.chat_protect_member_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  fixed boolean;
begin
  if tg_op <> 'DELETE' then
    return new;
  end if;
  fixed := exists (select 1 from public.chat_member_role_ref r where r.role_id = old.role_id)
        or (to_regclass('public.chat_staff_role_ref') is not null
            and exists (select 1 from public.chat_staff_role_ref r where r.role_id = old.role_id));
  if fixed then
    raise exception 'Deze rol is vast en kan niet worden verwijderd.';
  end if;
  return old;
end;
$$;
notify pgrst, 'reload schema';

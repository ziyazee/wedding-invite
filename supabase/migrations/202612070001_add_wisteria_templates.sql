begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where (id = 31 and template_code <> 'wisteria-garden')
       or (id = 32 and template_code <> 'wisteria-nikah')
  ) then
    raise exception 'Template ID 31 or 32 is already assigned to another template.';
  end if;
end $$;

-- Preview / testing first (is_active = false). Activate when ready for main catalog.
insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values
  (
    31,
    'wisteria-garden',
    'Wisteria Garden',
    'Classic',
    '/templates/wisteria-garden/share.jpg',
    '/wisteria-garden',
    false
  ),
  (
    32,
    'wisteria-nikah',
    'Wisteria Nikah',
    'Muslim',
    '/templates/wisteria-nikah/share.jpg',
    '/wisteria-nikah',
    false
  )
on conflict (template_code) do update set
  name = excluded.name,
  category = excluded.category,
  thumbnail_url = excluded.thumbnail_url,
  preview_url = excluded.preview_url,
  is_active = excluded.is_active,
  updated_at = now();

-- Both templates use count-only RSVP forms (no individual guest names).
create or replace function public.rsvp_count_only_template(p_template text)
returns boolean language sql immutable set search_path = public as $$
  select coalesce(
    p_template in ('6', '7', '9', '10', '11', '12', '13', '14', '15', '16', '17', '19', '29', '30', '31', '32'),
    false
  );
$$;

revoke all on function public.rsvp_count_only_template(text) from public;
grant execute on function public.rsvp_count_only_template(text) to anon, authenticated;

notify pgrst, 'reload schema';
commit;

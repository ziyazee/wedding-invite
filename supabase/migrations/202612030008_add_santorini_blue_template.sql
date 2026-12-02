begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 28 and template_code <> 'santorini-blue'
  ) then
    raise exception 'Template ID 28 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  28,
  'santorini-blue',
  'Santorini Blue',
  'Destination',
  '/templates/santorini-blue/opening-caldera-scene.jpg',
  '/santorini-blue',
  false
)
on conflict (template_code) do update set
  name = excluded.name,
  category = excluded.category,
  thumbnail_url = excluded.thumbnail_url,
  preview_url = excluded.preview_url,
  is_active = false,
  updated_at = now();

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where template_code = 'santorini-blue' and id <> 28
  ) then
    raise exception 'Santorini Blue is already assigned to a different template ID.';
  end if;
end $$;

commit;

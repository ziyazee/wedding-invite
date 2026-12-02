begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 24 and template_code <> 'botanical'
  ) then
    raise exception 'Template ID 24 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  24,
  'botanical',
  'Botanical',
  'Muslim',
  '/templates/botanical/opening-botanical-plate.jpg',
  '/botanical',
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
    where template_code = 'botanical' and id <> 24
  ) then
    raise exception 'Botanical is already assigned to a different template ID.';
  end if;
end $$;

commit;

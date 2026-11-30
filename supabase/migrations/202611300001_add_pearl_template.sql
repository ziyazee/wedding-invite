begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 19 and template_code <> 'pearl'
  ) then
    raise exception 'Template ID 19 is already assigned to another template.';
  end if;
end $$;

-- Seeded inactive on purpose: Pearl is in testing. loadTemplateCatalog() filters
-- on is_active, so it stays out of the dashboard and new-order flows while the
-- /pearl route still renders for review. Flip is_active to true to release it.
insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  19,
  'pearl',
  'Pearl',
  'Muslim',
  '/templates/pearl/share.jpg',
  '/pearl',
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
    where template_code = 'pearl' and id <> 19
  ) then
    raise exception 'Pearl is already assigned to a different template ID.';
  end if;
end $$;

commit;

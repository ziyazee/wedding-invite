begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 21 and template_code <> 'punjabi-heritage'
  ) then
    raise exception 'Template ID 21 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  21,
  'punjabi-heritage',
  'Punjabi Heritage',
  'Indian',
  '/templates/punjabi-heritage/opening-near.webp',
  '/punjabi-heritage',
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
    where template_code = 'punjabi-heritage' and id <> 21
  ) then
    raise exception 'Punjabi Heritage is already assigned to a different template ID.';
  end if;
end $$;

commit;

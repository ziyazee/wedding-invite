begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 26 and template_code <> 'punjabi-wedding'
  ) then
    raise exception 'Template ID 26 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  26,
  'punjabi-wedding',
  'Punjabi Wedding',
  'Indian',
  '/templates/punjabi-wedding/opening-poster.jpg',
  '/punjabi-wedding',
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
    where template_code = 'punjabi-wedding' and id <> 26
  ) then
    raise exception 'Punjabi Wedding is already assigned to a different template ID.';
  end if;
end $$;

commit;

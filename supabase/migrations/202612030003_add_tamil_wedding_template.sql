begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 23 and template_code <> 'tamil-wedding'
  ) then
    raise exception 'Template ID 23 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  23,
  'tamil-wedding',
  'Tamil Wedding',
  'Hindu',
  '/templates/tamil-wedding/opening-poster.jpg',
  '/tamil-wedding',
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
    where template_code = 'tamil-wedding' and id <> 23
  ) then
    raise exception 'Tamil Wedding is already assigned to a different template ID.';
  end if;
end $$;

commit;

begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 27 and template_code <> 'royal-hindu'
  ) then
    raise exception 'Template ID 27 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  27,
  'royal-hindu',
  'Royal Hindu',
  'Hindu',
  '/templates/royal-hindu/opening-far-sarovar.jpg',
  '/royal-hindu',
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
    where template_code = 'royal-hindu' and id <> 27
  ) then
    raise exception 'Royal Hindu is already assigned to a different template ID.';
  end if;
end $$;

commit;

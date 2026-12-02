begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 25 and template_code <> 'muslim-royal'
  ) then
    raise exception 'Template ID 25 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  25,
  'muslim-royal',
  'Muslim Royal',
  'Muslim',
  '/templates/muslim-royal/opening-far.jpg',
  '/muslim-royal',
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
    where template_code = 'muslim-royal' and id <> 25
  ) then
    raise exception 'Muslim Royal is already assigned to a different template ID.';
  end if;
end $$;

commit;

begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 20 and template_code <> 'kerala-dawn'
  ) then
    raise exception 'Template ID 20 is already assigned to another template.';
  end if;
end $$;

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  20,
  'kerala-dawn',
  'Kerala Dawn',
  'Indian',
  '/templates/kerala-dawn/opening-lit.jpg',
  '/kerala-dawn',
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
    where template_code = 'kerala-dawn' and id <> 20
  ) then
    raise exception 'Kerala Dawn is already assigned to a different template ID.';
  end if;
end $$;

commit;

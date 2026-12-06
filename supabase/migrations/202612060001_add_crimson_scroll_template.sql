begin;

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where id = 30 and template_code <> 'crimson-scroll'
  ) then
    raise exception 'Template ID 30 is already assigned to another template.';
  end if;
end $$;

-- Active in the main catalogue. Crimson Scroll's route ships in the same release.
insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  30,
  'crimson-scroll',
  'Crimson Scroll',
  'Muslim',
  '/templates/crimson-scroll/crimson-scroll-bg.jpg',
  '/crimson-scroll',
  true
)
on conflict (template_code) do update set
  name = excluded.name,
  category = excluded.category,
  thumbnail_url = excluded.thumbnail_url,
  preview_url = excluded.preview_url,
  is_active = true,
  updated_at = now();

do $$ begin
  if exists (
    select 1 from public.invitation_templates
    where template_code = 'crimson-scroll' and id <> 30
  ) then
    raise exception 'Crimson Scroll is already assigned to a different template ID.';
  end if;
end $$;

-- Crimson Scroll's reply form asks for a party size, never for guest names, so
-- it submits `guests: []`. Register it count-only (this widens the set; every
-- template that already succeeds keeps succeeding).
create or replace function public.rsvp_count_only_template(p_template text)
returns boolean language sql immutable set search_path = public as $$
  select coalesce(
    p_template in ('6', '7', '9', '10', '11', '12', '13', '14', '15', '16', '17', '19', '29', '30'),
    false
  );
$$;

revoke all on function public.rsvp_count_only_template(text) from public;
grant execute on function public.rsvp_count_only_template(text) to anon, authenticated;

notify pgrst, 'reload schema';
commit;

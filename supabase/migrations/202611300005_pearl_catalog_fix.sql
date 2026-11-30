begin;

-- Lands Pearl (19) in the catalog, active, in a single idempotent statement.
--
-- 202611300001 (insert, seeded inactive) and 202611300003 (activate) did not
-- reach the database, while 202611300002 did. Rather than depend on those two
-- running in the right order, this inserts-or-activates in one go and is safe
-- to re-run. If 300001 and 300003 were never applied anywhere, they can be
-- deleted in favour of this file.
--
-- Caution: 202611300001 forces is_active = false in its ON CONFLICT clause, so
-- if it is ever replayed after this file it will hide Pearl again.

insert into public.invitation_templates (
  id, template_code, name, category, thumbnail_url, preview_url, is_active
) values (
  19,
  'pearl',
  'Pearl',
  'Muslim',
  '/templates/pearl/share.jpg',
  '/pearl',
  true
)
on conflict (template_code) do update set
  name = excluded.name,
  category = excluded.category,
  thumbnail_url = excluded.thumbnail_url,
  preview_url = excluded.preview_url,
  is_active = true,
  updated_at = now();

-- company_id must stay null: the public landing policy is
-- `using (is_active and company_id is null)`, so a company-scoped row would be
-- invisible to signed-out visitors.
update public.invitation_templates
set company_id = null
where template_code = 'pearl' and company_id is not null;

do $$
declare ok boolean;
begin
  select is_active and company_id is null into ok
  from public.invitation_templates where id = 19 and template_code = 'pearl';
  if not coalesce(ok, false) then
    raise exception 'Pearl did not land as an active global template.';
  end if;
end $$;

commit;

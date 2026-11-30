begin;

-- Release Pearl (19) from testing. 202611300001 seeded it with is_active = false
-- so it appeared only on /testing567; this activates it, so loadTemplateCatalog()
-- now returns it for the client dashboard and the public landing as well.
--
-- Note for anyone replaying migrations: 202611300001 forces is_active = false in
-- its ON CONFLICT clause, so it must stay ordered before this file.

do $$ begin
  if not exists (select 1 from public.invitation_templates where id = 19 and template_code = 'pearl') then
    raise exception 'Pearl (template 19) is not in the catalog. Apply 202611300001_add_pearl_template.sql first.';
  end if;
end $$;

update public.invitation_templates
set is_active = true,
    updated_at = now()
where id = 19 and template_code = 'pearl';

commit;

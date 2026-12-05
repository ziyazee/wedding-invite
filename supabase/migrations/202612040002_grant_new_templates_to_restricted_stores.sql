-- When a shared template becomes active, grant it to every restricted store.
-- Unrestricted stores already see all active shared templates, so they need no rows.
-- Existing grants are left unchanged; this only applies to templates activated from now on.
create or replace function public.grant_shared_template_to_restricted_stores() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.is_active and new.company_id is null then
    insert into public.company_template_access (company_id, template_id)
    select c.id, new.id
    from public.companies c
    where c.catalog_restricted
    on conflict do nothing;
  end if;
  return new;
end $$;
revoke all on function public.grant_shared_template_to_restricted_stores() from public;

drop trigger if exists invitation_templates_grant_restricted_stores on public.invitation_templates;
create trigger invitation_templates_grant_restricted_stores
  after insert or update of is_active, company_id on public.invitation_templates
  for each row execute function public.grant_shared_template_to_restricted_stores();

notify pgrst, 'reload schema';

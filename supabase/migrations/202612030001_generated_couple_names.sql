-- Single source for the couple's names: form_data. groom_name and bride_name on
-- orders and test_order become generated columns read from form_data, so they
-- can no longer drift from the invitation details. Existing values are
-- preserved (the check below refuses to run if any row disagrees).
begin;

-- 1. Refuse to run if any stored column already disagrees with form_data.
do $$ begin
  if exists (
    select 1 from public.orders
    where groom_name is distinct from form_data->>'groom'
      or bride_name is distinct from form_data->>'bride'
  ) or exists (
    select 1 from public.test_order
    where groom_name is distinct from form_data->>'groom'
      or bride_name is distinct from form_data->>'bride'
  ) then
    raise exception 'Some orders have names that differ from form_data. Reconcile them before applying this migration.';
  end if;
end $$;

-- 2. Drop triggers that reference the columns being replaced.
drop trigger if exists orders_validate_payload on public.orders;
drop trigger if exists test_order_validate_payload on public.test_order;
drop trigger if exists test_order_initialize on public.test_order;

-- 3. Replace the stored name columns with generated columns.
alter table public.orders drop column groom_name, drop column bride_name;
alter table public.orders
  add column groom_name text generated always as (form_data->>'groom') stored,
  add column bride_name text generated always as (form_data->>'bride') stored;

alter table public.test_order drop column groom_name, drop column bride_name;
alter table public.test_order
  add column groom_name text generated always as (form_data->>'groom') stored,
  add column bride_name text generated always as (form_data->>'bride') stored;

-- 4. Validator reads form_data directly. Generated columns are not reliably
--    populated inside BEFORE triggers, so the checks must not depend on them.
create or replace function public.validate_order_payload() returns trigger
language plpgsql set search_path = public
as $$
declare event_item jsonb;
begin
  if jsonb_typeof(new.form_data) <> 'object'
    or nullif(trim(new.form_data->>'groom'),'') is null
    or nullif(trim(new.form_data->>'bride'),'') is null
    or nullif(trim(new.phone_number),'') is null then
    raise exception 'Groom name, bride name, and phone number are required.';
  end if;
  if not exists (select 1 from public.invitation_templates where id=(new.form_data->>'template')::integer and template_code=new.template_code and is_active) then
    raise exception 'The selected invitation template is not active.';
  end if;
  if jsonb_typeof(new.form_data->'events') is distinct from 'array'
    or coalesce(jsonb_array_length(new.form_data->'events'), 0) < 1
    or coalesce(jsonb_array_length(new.form_data->'events'), 0) > 10 then
    raise exception 'An order must contain between one and ten event details.';
  end if;
  if nullif(trim(new.form_data->>'date'),'') is null
    or new.form_data->>'date' !~ '^\d{4}-\d{2}-\d{2}$'
    or coalesce(new.form_data->>'time','') !~ '^([01]\d|2[0-3]):[0-5]\d$'
    or coalesce(new.form_data->>'offset','') !~ '^[+-](0\d|1[0-4]):(00|15|30|45)$'
    or nullif(trim(new.form_data->>'venue'),'') is null
    or nullif(trim(new.form_data->>'address'),'') is null then
    raise exception 'Wedding date, time, venue, and address are required.';
  end if;
  for event_item in select value from jsonb_array_elements(new.form_data->'events') loop
    if nullif(trim(event_item->>'title'),'') is null or nullif(trim(event_item->>'date'),'') is null
      or event_item->>'date' !~ '^\d{4}-\d{2}-\d{2}$'
      or (nullif(trim(coalesce(event_item->>'time','')),'') is not null and coalesce(event_item->>'time','') !~ '^([01]\d|2[0-3]):[0-5]\d$')
      or nullif(trim(event_item->>'venue'),'') is null
      or nullif(trim(event_item->>'address'),'') is null then
      raise exception 'Each celebration needs a name, date, venue, and address.';
    end if;
  end loop;
  return new;
end $$;

create trigger orders_validate_payload
before insert or update of form_data, template_code, phone_number on public.orders
for each row execute function public.validate_order_payload();
create trigger test_order_validate_payload
before insert or update of form_data, template_code, phone_number on public.test_order
for each row execute function public.validate_order_payload();

-- 5. Slug builder reads form_data (BEFORE insert, so generated columns are not yet set).
create or replace function public.initialize_test_order() returns trigger
language plpgsql set search_path = public, extensions as $$
declare couple_slug text;
begin
  couple_slug := left(regexp_replace(lower(
    case when new.form_data->'brideFirst' = 'true'::jsonb
      then new.form_data->>'bride' || new.form_data->>'groom'
      else new.form_data->>'groom' || new.form_data->>'bride' end
  ), '[^a-z0-9]', '', 'g'), 60);
  new.published_path := 'test-invite/' || coalesce(nullif(couple_slug, ''), 'invitation') || '-' || new.id::text;
  new.management_id := 'test-' || new.id::text || '-' ||
    translate(encode(gen_random_bytes(12), 'base64'), '+/', '-_');
  return new;
end;
$$;

create trigger test_order_initialize before insert on public.test_order
for each row execute function public.initialize_test_order();

-- 6. RPCs stop writing the generated columns; they update form_data only.
create or replace function public.update_company_order(
  p_order_id bigint,
  p_form_data jsonb,
  p_phone_number text
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_order public.orders%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in to update this order.';
  end if;

  if jsonb_typeof(p_form_data) is distinct from 'object' then
    raise exception 'Invitation details are invalid.';
  end if;

  update public.orders
  set form_data = p_form_data,
      phone_number = p_phone_number
  where id = p_order_id
    and company_id = public.current_user_company_id()
  returning * into updated_order;

  if not found then
    raise exception 'Order not found for your company.';
  end if;

  return jsonb_build_object('saved', true, 'id', updated_order.id);
end;
$$;

create or replace function public.update_order_management(
  p_management_id text,
  p_form_data jsonb
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare updated_order public.orders%rowtype;
begin
  if jsonb_typeof(p_form_data) is distinct from 'object' then
    raise exception 'Invitation details are invalid.';
  end if;

  update public.orders
  set form_data = p_form_data
  where management_id = p_management_id
  returning * into updated_order;

  if not found then
    raise exception 'This management link is invalid.';
  end if;

  return jsonb_build_object('saved', true, 'details', updated_order.form_data);
end;
$$;

create or replace function public.update_test_order(
  p_order_id bigint,
  p_form_data jsonb,
  p_phone_number text
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_order public.test_order%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in to update this order.';
  end if;

  if jsonb_typeof(p_form_data) is distinct from 'object' then
    raise exception 'Invitation details are invalid.';
  end if;

  update public.test_order
  set form_data = p_form_data,
      phone_number = p_phone_number
  where id = p_order_id
    and company_id = public.current_user_company_id()
    and status = 'CREATED'
    and exists (select 1 from public.companies c where c.id = company_id and c.is_test_account and c.is_active)
  returning * into updated_order;

  if not found then
    raise exception 'Order not found for your company.';
  end if;

  return jsonb_build_object('saved', true, 'id', updated_order.id);
end;
$$;

create or replace function public.update_test_order_management(
  p_management_id text,
  p_form_data jsonb
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare updated_order public.test_order%rowtype;
begin
  if jsonb_typeof(p_form_data) is distinct from 'object' then
    raise exception 'Invitation details are invalid.';
  end if;

  update public.test_order
  set form_data = p_form_data
  where management_id = p_management_id
  returning * into updated_order;

  if not found then
    raise exception 'This management link is invalid.';
  end if;

  return jsonb_build_object('saved', true, 'details', updated_order.form_data);
end;
$$;

notify pgrst, 'reload schema';
commit;

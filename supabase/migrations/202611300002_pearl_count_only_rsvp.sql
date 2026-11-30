begin;

-- Pearl (19) asks guests for a party size per ceremony and never for individual
-- names, the same shape Embroidered Garden (6) already uses. Both RSVP RPCs
-- hard-coded template 6, so a Pearl reply with a party larger than one was
-- rejected with "Please enter valid guest details.".
--
-- The count-only set now lives in one helper instead of being repeated inside
-- two function bodies, so adding the next such template is a one-line change.
--
-- The order_rsvps CHECK constraint already permits count-only replies
-- (cardinality(additional_guests) = 0 with guest_count >= 1 and no upper
-- bound), so only the RPC gate needed widening.

create or replace function public.rsvp_count_only_template(p_template text)
returns boolean language sql immutable set search_path = public as $$
  select coalesce(p_template in ('6', '19'), false);
$$;

revoke all on function public.rsvp_count_only_template(text) from public;
grant execute on function public.rsvp_count_only_template(text) to anon, authenticated;

create or replace function public.submit_order_rsvp(
  p_order_id bigint,
  p_published_path text,
  p_submission_token uuid,
  p_full_name text,
  p_attendance text,
  p_guest_count integer,
  p_additional_guests text[],
  p_message text
) returns jsonb
language plpgsql security definer set search_path = public
as $$
declare count_only boolean;
begin
  select public.rsvp_count_only_template(form_data->>'template') into count_only
  from public.orders
  where id = p_order_id and published_path = p_published_path
    and status = 'READY' and (expires_at is null or expires_at > now())
  for share;
  if not found then
    raise exception 'This invitation is no longer accepting replies.';
  end if;

  if p_submission_token is null then
    raise exception 'A reply token is required. Please reload the invitation.';
  end if;
  if p_full_name is null or length(btrim(p_full_name)) not between 1 and 120 then
    raise exception 'Please enter a full name of up to 120 characters.';
  end if;
  if p_attendance is null or p_attendance not in ('yes', 'no') then
    raise exception 'Please select whether you will be attending.';
  end if;
  -- Ignore names from older cached count-only forms too.
  if count_only then
    p_additional_guests := array[]::text[];
  end if;
  if p_guest_count is null or p_additional_guests is null
    or coalesce(array_ndims(p_additional_guests), 1) <> 1 then
    raise exception 'Please enter valid guest details.';
  end if;
  if (p_attendance = 'yes' and (p_guest_count < 1
      or (not count_only and (p_guest_count > 10 or cardinality(p_additional_guests) <> p_guest_count - 1))))
    or (p_attendance = 'no' and (p_guest_count <> 0 or cardinality(p_additional_guests) <> 0)) then
    raise exception 'Please enter valid guest details.';
  end if;
  if exists (
    select 1 from unnest(p_additional_guests) as guests(name)
    where name is null or length(btrim(name)) not between 1 and 120
  ) then
    raise exception 'Please enter each additional guest name (up to 120 characters).';
  end if;
  if length(coalesce(p_message, '')) > 1000 then
    raise exception 'Please keep your message within 1000 characters.';
  end if;

  insert into public.order_rsvps (
    order_id, submission_token, full_name, attendance, guest_count, additional_guests, message
  ) values (
    p_order_id, p_submission_token, btrim(p_full_name), p_attendance, p_guest_count,
    array(select btrim(name) from unnest(p_additional_guests) as guests(name)),
    btrim(coalesce(p_message, ''))
  )
  on conflict (order_id, submission_token) do update
  set full_name = excluded.full_name,
      attendance = excluded.attendance,
      guest_count = excluded.guest_count,
      additional_guests = excluded.additional_guests,
      message = excluded.message;

  return jsonb_build_object('saved', true);
end;
$$;

revoke all on function public.submit_order_rsvp(bigint, text, uuid, text, text, integer, text[], text) from public;
grant execute on function public.submit_order_rsvp(bigint, text, uuid, text, text, integer, text[], text) to anon, authenticated;

create or replace function public.submit_invitation_rsvp(
  p_invitation_id bigint, p_order_id bigint, p_published_path text, p_submission_token uuid,
  p_full_name text, p_attendance text, p_guest_count integer, p_additional_guests text[], p_message text
) returns jsonb language plpgsql security definer set search_path = public
as $$
declare count_only boolean;
begin
  select public.rsvp_count_only_template(i.form_data->>'template') into count_only
  from public.invitations i
  join public.couple_orders c on c.id=i.couple_order_id
  where i.id=p_invitation_id and i.published_path=p_published_path and i.status='READY'
    and c.legacy_order_id=p_order_id and (i.expires_at is null or i.expires_at>now())
  for share of i;
  if not found then raise exception 'This invitation is no longer accepting replies.'; end if;
  if p_submission_token is null or p_full_name is null or length(btrim(p_full_name)) not between 1 and 120 then
    raise exception 'Please enter a full name of up to 120 characters.';
  end if;
  if p_attendance not in ('yes','no') then raise exception 'Please select whether you will be attending.'; end if;
  if count_only then p_additional_guests := array[]::text[]; end if;
  if p_guest_count is null or p_additional_guests is null
    or coalesce(array_ndims(p_additional_guests),1)<>1
    or (p_attendance='yes' and (p_guest_count<1 or (not count_only and (p_guest_count>10 or cardinality(p_additional_guests)<>p_guest_count-1))))
    or (p_attendance='no' and (p_guest_count<>0 or cardinality(p_additional_guests)<>0)) then
    raise exception 'Please enter valid guest details.';
  end if;
  if exists(select 1 from unnest(p_additional_guests) guest where guest is null or length(btrim(guest)) not between 1 and 120) then
    raise exception 'Please enter each additional guest name (up to 120 characters).';
  end if;
  if length(coalesce(p_message,''))>1000 then raise exception 'Please keep your message within 1000 characters.'; end if;
  insert into public.order_rsvps(order_id,invitation_id,submission_token,full_name,attendance,guest_count,additional_guests,message)
  values(p_order_id,p_invitation_id,p_submission_token,btrim(p_full_name),p_attendance,p_guest_count,
    array(select btrim(guest) from unnest(p_additional_guests) guest),btrim(coalesce(p_message,'')))
  on conflict(order_id,submission_token) do update set invitation_id=excluded.invitation_id,
    full_name=excluded.full_name,attendance=excluded.attendance,guest_count=excluded.guest_count,
    additional_guests=excluded.additional_guests,message=excluded.message;
  return jsonb_build_object('saved',true);
end;
$$;
revoke all on function public.submit_invitation_rsvp(bigint,bigint,text,uuid,text,text,integer,text[],text) from public;
grant execute on function public.submit_invitation_rsvp(bigint,bigint,text,uuid,text,text,integer,text[],text) to anon, authenticated;

notify pgrst, 'reload schema';
commit;

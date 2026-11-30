begin;

-- Every invitation template asks guests for a party size and none ask for
-- individual guest names, so they all submit `guests: []`. But only templates
-- 6 and 19 were registered count-only, so both RSVP RPCs rejected any reply
-- with a party larger than one from the rest:
--
--   Bloom (7)                 src/pages/bloom/Bloom.tsx
--   Maroon Letter (9)         via src/invitations/orderFrameAdapter.ts
--   Emerald Parchment (10)    via orderFrameAdapter
--   Royal Jodhpur (11)        via orderFrameAdapter
--   Destination Wedding (12)  via orderFrameAdapter
--   Raabta (13)               src/pages/raabta/RsvpSection.tsx
--   Qubool (14)               via orderFrameAdapter
--   Mangal (15)               via orderFrameAdapter
--   Viah (16)                 via orderFrameAdapter
--   Tajmahal (17)             src/templates/Tajmahal.tsx
--
-- Each failed with "Please enter valid guest details." because the RPC requires
-- cardinality(additional_guests) = guest_count - 1 for templates outside the
-- count-only set. This only widens that set, so no reply that already succeeds
-- can start failing.
--
-- Templates 1-5, 8 and 18 are omitted: they either use the shared
-- InvitationRsvp, which does collect guest names, or have no reply flow. Add a
-- template here when its form asks for a count rather than names.

create or replace function public.rsvp_count_only_template(p_template text)
returns boolean language sql immutable set search_path = public as $$
  select coalesce(
    p_template in ('6', '7', '9', '10', '11', '12', '13', '14', '15', '16', '17', '19'),
    false
  );
$$;

revoke all on function public.rsvp_count_only_template(text) from public;
grant execute on function public.rsvp_count_only_template(text) to anon, authenticated;

notify pgrst, 'reload schema';
commit;

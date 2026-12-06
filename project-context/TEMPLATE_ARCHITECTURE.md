# Template Architecture

## Template Categories

### 1. Native React Templates (Target Architecture)

Templates that use shared components from `src/invitations/components/`:

| ID | Template | Entry | Status |
|----|----------|-------|--------|
| 1 | Royal Grace | `src/pages/MohadRahma.tsx` | Migrated, verification pending |
| 2 | Majestic | `src/pages/majestic/Majestic.tsx` | Migrated, verification pending |
| 5 | Secret Garden | `src/pages/secret-garden/SecretGarden.tsx` | Migrated |
| 29 | Darwaza | `src/pages/darwaza/Darwaza.tsx` | New native build; see PROJECT_CONTEXT.md |
| 30 | Crimson Scroll | `src/pages/crimson-scroll/CrimsonScroll.tsx` | New native build, active in the catalogue; see PROJECT_CONTEXT.md |

**Component contract:**
```tsx
<InvitationLayoutProvider layout={details.textOverrides}>
  <InvitationSection data-invite-section="section-name">
    <EditableText as="h2" textId="t{id}.section.field" label="Field · section">
      {text}
    </EditableText>
    <InvitationMedia src="..." priority />
  </InvitationSection>
</InvitationLayoutProvider>
```

### 2. AnimatedInvitation Templates (DOM Personalization)

Templates loaded as HTML and personalized via JavaScript DOM manipulation:

| ID | Template | HTML Source |
|----|----------|------------|
| 6 | Embroidered Garden | `public/templates/embroidered-garden/index.html` |
| 7 | Bloom | `public/templates/bloom/index.html` |

**Flow:** Fetch HTML → DOMParser → Replace names/dates → Inject into iframe → `TextLayoutLayer` for editing

### 3. OrderFrameInvitation Templates (Iframe Adapters)

Same-origin iframe with order personalization via `orderFrameAdapter.ts`:

| ID | Template | HTML Source |
|----|----------|------------|
| 9 | Maroon Letter | `public/templates/maroon-letter/index.html` |
| 10 | Emerald Parchment | `public/templates/emerald-parchment/index.html` |
| 11 | Royal Jodhpur | `public/templates/shaadipath-t02/index.html` |
| 12 | Destination Wedding | `public/templates/destination-wedding/index.html` |
| 13 | Raabta | `public/templates/raabta/index.html` |
| 14 | Qubool | `public/templates/qubool/index.html` |

### 4. Standalone Page Components

| ID | Template | Component |
|----|----------|-----------|
| 3 | A Timeless Union | `src/pages/ATimelessUnion.tsx` → `a-timeless-union/` |
| 4 | Mandap at Dusk | `src/pages/MandapAtDusk.tsx` |
| 8 | The Artful Love Story | `src/pages/ArtfulLoveStory.tsx` |

## Template Registration

### Code Registration (`model.ts`)
The `designs[]` array in `src/invitations/model.ts` defines all 14 templates with ID, name, description, route, image, and color.

### Database Registration (`invitation_templates`)
Supabase table stores template catalog with `id`, `template_code`, `name`, `category`, `thumbnail_url`, `preview_url`, `is_active`.

### Renderer Registration (`InvitationRenderer.tsx`)
The `templateComponent` map and `renderTemplate()` function route template IDs to their component implementations.

## Template Data Flow

```
Order form_data (InvitationData)
  → InvitationRenderer
    → Template Component
      ├── Native: props.details → React components
      ├── AnimatedInvitation: DOM text replacement + personalize functions
      └── OrderFrameInvitation: orderFrameAdapter → iframe postMessage
```

## Text Override System

### ID Convention
```
t{template_id}.{section}.{field}
t{template_id}.event-{event_id}.{field}
```

Examples: `t1.opening.groom`, `t2.welcome.bride`, `t1.event-wedding.title`

### Storage
```json
{
  "version": 1,
  "elements": {
    "t1.opening.groom": { "fontSize": 60, "x": 0.02, "y": -0.03 }
  }
}
```

Stored in `orders.form_data.textOverrides`. Values: fontSize (8–160 CSS px), x/y (-1 to 1, section fraction offsets).

### Editing Pathway
- **Native templates**: `EditableText` component reads CSS variables from `InvitationLayoutProvider`
- **Iframe templates**: `TextLayoutLayer` + `legacyTextAdapters.ts` map DOM elements to semantic IDs

## Template Asset Structure

Each template has assets under `public/templates/{name}/`:
```
public/templates/
├── royal-grace/           # Template 1 assets
├── majestic/assets/       # Template 2 assets
├── a-timeless-union/      # Template 3 assets
├── mandap-at-dusk/        # Template 4 assets
├── secret-garden/assets/  # Template 5 assets
├── embroidered-garden/    # Template 6 (HTML + assets)
│   └── index.html         # AnimatedInvitation source
├── bloom/                 # Template 7 (HTML + assets)
│   └── index.html         # AnimatedInvitation source
├── the-artful-love-story/ # Template 8 assets
├── maroon-letter/         # Template 9 (HTML + assets)
├── emerald-parchment/     # Template 10 (HTML + assets)
├── shaadipath-t02/        # Template 11 (HTML + assets)
├── destination-wedding/   # Template 12 (HTML + assets)
├── raabta/                # Template 13 (HTML + assets)
├── qubool/                # Template 14 (HTML + assets)
└── deprecated/            # Legacy template assets
```

## How to Add a New Template

1. **Choose implementation type**: Native React (preferred) or iframe adapter
2. **Create assets**: Place in `public/templates/{template-name}/`
3. **Register in model**: Add entry to `designs[]` in `src/invitations/model.ts`
4. **Create component**: Implement page component in `src/pages/`
5. **Register route**: Add lazy import and `<Route>` in `src/App.tsx`
6. **Register renderer**: Add to `templateComponent` map or `renderTemplate()` in `InvitationRenderer.tsx`
7. **Add sample data**: Add example in `src/invitations/templateData.ts`
8. **Database migration**: Insert row in `invitation_templates`
9. **Text adapters**: If iframe-based, add mappings in `legacyTextAdapters.ts`
10. **Apply design rules**: Implement Names Fit, Card Content Fit, etc. as needed

## Migration Strategy (iframe → Native React)

Status: Royal Grace and Majestic migrated; 9 templates remain.

Migration checklist per template:
- Create `src/pages/{name}/` directory
- Use `InvitationLayoutProvider`, `InvitationSection`, `EditableText`, `InvitationMedia`
- Preserve existing text IDs (`t{id}.*`)
- Preserve existing event IDs
- Keep backward compatibility with version-1 textOverrides
- Scoped CSS (no global style leaks)
- Own font loading (bypass SiteFonts)
- Native `InvitationRsvp` component
- Visual parity verification before deploying

## Template 19 — Pearl (live; not visually verified)

Native React, ported from an externally authored design. Files:
`src/pages/pearl/{Pearl.tsx, PearlRsvp.tsx, Pearl.css, pearlFields.ts, pearlFit.ts, usePearlMotion.ts}`,
assets, opening film and self-hosted fonts in `public/templates/pearl/`, catalog
row in `supabase/migrations/202611300001_add_pearl_template.sql`.

**No design reuse — hard rule.** Pearl must not borrow visual components from
other templates. Every piece of its design is its own, including the reply form
(`PearlRsvp.tsx`). Only non-visual infrastructure is shared: `EditableText` /
`InvitationLayoutProvider` / `InvitationSection` (the text-override and geometry
contract) and `saveOrderRsvp` (transport). Do not swap any of Pearl's design in
for a shared equivalent.

**Released to production.** `202611300001_add_pearl_template.sql` seeded Pearl
with `is_active = false` so it appeared only on `/testing567`;
`202611300003_activate_pearl_template.sql` then sets `is_active = true`, so
`loadTemplateCatalog(true)` now returns it and Pearl appears on the client
dashboard and the public landing as well. `is_active` is the only visibility
gate in this repo — there is no separate allowlist.

Keep those two migrations in filename order: 202611300001 forces
`is_active = false` in its `ON CONFLICT` clause, so replaying it after the
activation would hide Pearl again.

`TEMPLATE_DISPLAY_ORDER` places Pearl at 14, last among the ordered templates —
change that number to move it up the grid. The named `/pearl` route renders the
authored sample content when no `details` prop is supplied.

**Fixed-canvas layout.** Unlike the flow-based templates, Pearl positions text
absolutely on a 1080-unit canvas. `unit(n)` in `pearlFit.ts` resolves to
`n/45 * var(--fit)` where `.cd-fit` defines `--fit: calc(100cqw / 24)`, so a
design coordinate is exactly `n/1080` of the column width. The cover layer
instead measures against `--iw`/`--ih` with a 1.0125 correction factor.

**Centering vs. saved offsets.** The source design centred text with
`translate: -50% 0`, which `EditableText` also uses for saved positions. The port
moves centring onto a wrapper span so `EditableText` keeps sole ownership of
`translate`; the template's `transform` stays free for the `[data-rise]` reveal.
Keep this split when editing — collapsing it back breaks dashboard positioning.

**Text IDs** are `t19.{section}.{field}`. In the invitation-wording block the id
travels inside each row tuple rather than a parallel array, because hidden rows
are filtered before render and would otherwise renumber every id.

**Fitting.** `useMonogramFit` alpha-scans each initial on a canvas and scales it
down until it clears the artwork's painted frame, using the per-row bounds in
`INK_BOUNDS`; it falls back to the authored placement in `INK_ANCHORS` until the
script font has loaded. `useFitSize` measures real font metrics; `shrinkToFit`
and `sampleFit` are the pre-load estimates.

**Reply form — `PearlRsvp.tsx`, Pearl's own markup, the standard field set.**
Styling and markup are Pearl's alone, but the fields match Bloom, Raabta and
Tajmahal: "Your name" (80), "Will you attend?" (Joyfully accepts / Regretfully
declines), "Number in your party" (1–20, shown only once attendance is
accepted), "A message for the couple" (500). Text ids are `t19.reply.*`; the
section is `data-invite-section="reply"` with `id="rsvp"`.

The source design also asked for a reply per ceremony and an "Email or phone"
contact, and carried a `website` honeypot. All three were dropped deliberately
so every template's replies stay uniform and `message` holds nothing but the
guest's message. Do not reintroduce them without columns to store them in.

The form is **collapsed by default**, and the Respond section's "RSVP now"
button is its single entry point — do not add a second one. That button calls
`openReply` in `Pearl.tsx` rather than following its `#rsvp` href: it sets
`replyOpen`, then scrolls on the next animation frame so the scroll targets the
expanded section rather than the collapsed one, and focus moves to the name
field.

While collapsed the section renders no content and `pl-reply-collapsed` zeroes
its padding and min-height, so nothing is drawn — but the element stays mounted
so `#rsvp` remains a valid scroll target. Do not unmount it; the scroll would
then race React's commit.

**What is actually stored.** Replies land in `public.order_rsvps` via
`saveOrderRsvp` → `submit_order_rsvp` (or `submit_invitation_rsvp` for couple
invitations). That table holds one row per guest: `full_name`, `attendance`,
`guest_count`, `additional_guests`, `message`. Every field maps 1:1 — no value
is inferred, aggregated, or smuggled into `message`.

**Count-only replies.** Pearl sends `additional_guests` empty, as does every
other template: none of them ask for individual guest names. Both RPCs gated
that on `form_data->>'template' = '6'`, so every other template rejected a
party larger than one with "Please enter valid guest details."
`202611300002_pearl_count_only_rsvp.sql` replaced the hard-coded check in both
functions with `public.rsvp_count_only_template()`, and
`202611300004_count_only_all_templates.sql` widens that set to every template
whose form asks for a count (6, 7, 9–17, 19). **Register new count-only
templates in that function, not in the RPC bodies.** The `order_rsvps` CHECK
constraint already permitted count-only replies with no upper bound on
`guest_count`, so the 1–20 range needs no constraint change.

**Opening film.** The envelope clip is `opening-av1.webm` (AV1) with an
`opening.mp4` fallback and `opening.webp` as poster, played over the cover on
tap. The invitation dissolves in on `ended`; `onTimeUpdate` lifts the hero text
one second before the end. Reduced-motion viewers and failed playback skip
straight in. Before playback the cover shows the static `opening.webp` via
`pl-mirror-frame`.

**Deliberate divergences.** The countdown uses the order's `offset` rather than
the source's hard-coded Europe/London. Self-hosted fonts moved from `/fonts/` to
this template's own folder, and the `?v=148` asset cache-buster was dropped.

**Verification status.** `tsc -b` and `vite build` both pass clean (checked
2026-11-30); Pearl emits its own lazy chunk, ~34 kB JS + ~10 kB CSS. Not yet
compared visually against the source in a browser — the monogram canvas fitter,
the mirrored artwork strips, the opening-clip timing and the reveal timings are
the likeliest places to drift. Background music
(`public/templates/pearl/music.m4a`) is present but unwired; this repo supplies
audio per order via `details.music`.

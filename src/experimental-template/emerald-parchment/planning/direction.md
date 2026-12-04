# Emerald Parchment (experimental) — Direction: "Malabar Lantern Night"

Approved by the user up front ("you have all approval"). Sources: `cultural-direction.md`, `reference-analysis.md`.

## Concept

The existing film stays as the entry: a scroll unrolls on bottle-green velvet and only the couple's names and the date are written onto the opened sheet. After it, the paper concept stops. The invitation becomes a Kerala Muslim night gathering lit by pierced brass lanterns, framed by carved teak lattice and 8-point khatam geometry. Mood follows the evenings: Mylanchi (warm, lively) → Nikah (hushed, luminous) → Walima (rich, abundant).

## Tokens

| Token | Hex | Use |
|---|---|---|
| bg | `#0B1A12` | page: velvet bottle-green leaning emerald |
| bgDeep | `#050D08` | deepest wells, scrims |
| bgElevated | `#12261B` | card panels |
| emerald | `#1D4D38` | panel gradients, lattice shadow |
| jewel | `#2F7A5A` | rare accent, focus rings |
| gold | `#C9A06A` | brass line art, labels |
| goldBright | `#E4C48C` | bright strokes, numerals |
| goldDim | `#93703F` | shadow brass |
| goldDeep | `#573F22` | engraved depth |
| text | `#F3DAB9` | ivory (film's "white"; no pure white anywhere) |
| textSoft | `#E6CCA6` | secondary |
| textMuted | `#BFA889` | body |
| textDim | `#8E7C63` | meta |
| lamp | `#FFD58A` | lantern glow, embers |
| mylanchi | `#8A3B1F` | Mylanchi event accent only |
| ink | `#1E3A2B` | Opening names on parchment |
| sepia | `#4A3520` | Opening date on parchment |

Fonts: Gilda Display (display), Newsreader (body, italics for eyebrows), Amiri (Bismillah, dua), Aref Ruqaa (event eyebrow words نِكَاح / وَلِيمَة only).

## Section order

Opening (film, names only) → Couple "Under the lanterns" → Countdown "The night harbour" → Celebrations "Evenings of joy" → RSVP "Be our guest" → Closing "Light at the window".

## Sections

- **Opening.** Film `public/templates/emerald-parchment/intro.mp4` (4 s, holds its last frame), poster `intro.webp`. Tap button in the quiet velvet above the rolled scroll (≈27 svh). Names + "&" + date written onto the sheet from 2.45 s with an ink-soak (opacity + blur + tracking, no travel). Ink `#1E3A2B` multiply, "&" brass `#8A6534`, date sepia. Block 38–72 svh. Particles: lantern embers + tiny khatam stars at the margins.
- **Couple.** Lantern valance hangs from the top edge and sways ≤2°. Bismillah (Amiri, once). Two content-driven family panels: teak-lattice crest on the top edge, mirrored girih corners at the bottom, CSS double hairline + dotted brass stitch, parent rule. Between them, an SVG girih knot (two 8-point stars woven) with a gold mahr drop that draws on. Particles: brass khatam stars + lantern motes.
- **Countdown.** Night-harbour scene (uru at anchor, tiered Malabar mosque silhouette, one crescent) pinned at the bottom with full aspect, masked top edge. Units are SVG brass 8-point star plaques (two interlaced squares) on a drawn-on lantern-chain rail with small drops. Seconds plaque rotates its inner star a step per tick. Particles: stars twinkle in the sky, water glints.
- **Celebrations.** Content-driven cards: CSS emerald panel, generated cusped-arch cornice with bell drops on the top edge (width tied to card), mirrored islimi corners, generated brass 8-point date plaque with live day/month, event motif matcher (mylanchi / nikah / walima / fallback khatam), map + calendar actions as small brass-edged tabs. Arabic eyebrow word for Nikah/Walima. Particles: henna leaves, rose-attar petals, khatam stars.
- **RSVP.** Attar bottle + bukhoor burner header with a CSS/SVG smoke curl. Form framed by an SVG teak-lattice arch (jaali border drawn in SVG), calm fields with underline inputs, answer tiles shaped as cusped arches. Particles: incense motes rising.
- **Closing.** Lattice window scene with a lit lantern and dawn sky, quiet band above the sill for the dua (Amiri) → transliteration → translation → names → date → sign-off. Masked top edge. Particles: dawn motes and a few fading stars.

## Asset manifest

Transparent ornaments are generated on flat `#0057FF` and keyed with `workflow/tools/key.py`. Opaque scenes are JPG. No text, letters, calligraphy, people or animals in any image. Nothing from the film (paper, scroll, gypsophila, tray, velvet drape).

Ornament preamble (O): "Single isolated ornament, photographic studio still-life of a real crafted object, antique satin brass and gilded carved dark teak, warm 3000K key light from the upper left, soft form shading on the object only, placed on a perfectly flat uniform solid #0057FF chroma-blue background with no gradient, no floor, no cast shadow, no reflection, no vignette; crisp clean silhouette; no blue or turquoise anywhere on the object; no text, no letters, no calligraphy, no people, no animals."

Scene preamble (S): "Photographic still-life / night scene, deep bottle-green and emerald palette with antique brass and warm ivory light, single warm key light from the upper left (3000K lantern-gold), matte, hushed heirloom luxury, deep natural vignette into near-black corners; muted warm palette only; no pure white, no blue cast, no chrome, no text, no letters, no calligraphy, no people, no animals, no watermark."

| # | File | Section role | Aspect / render width | Alpha | Prompt (after preamble) |
|---|---|---|---|---|---|
| 1 | `family-lattice-crest` | Family top edge | 16:9 → 720w | yes | O + "a wide horizontal crest band of Kerala carved teak lattice (geometric jaali screen of interlocking squares and stars) with gilded edges, a raised central medallion of a brass 8-point khatam star, the band tapering to scrolled ends; symmetrical, front view, wider than tall" |
| 2 | `family-girih-corner` | Family corner, mirrored | 1:1 → 360w | yes | O + "a single corner ornament: a quarter girih rosette of interlaced antique-gold strapwork forming an 8-point star segment, with one strand of carved teak lattice running along each edge, designed for the bottom-left corner of a frame, the right angle at bottom-left" |
| 3 | `couple-lantern-valance` | Couple signature | 16:9 → 1000w | yes | O + "a row of seven pierced brass Islamic lanterns (fanoos) hanging at staggered heights from fine brass chains attached to a thin carved teak rail along the top edge; each lantern pierced with 8-point star patterns, a warm amber candle glow inside; the tallest lantern in the centre, symmetrical arrangement, front view, chains reach the top edge" |
| 4 | `countdown-harbour-night` | Countdown scene | 9:16 → 1080w | no | S + "a calm Kerala backwater harbour at night seen from the shore: a traditional wooden uru dhow at anchor in the lower third with one lantern on its mast, beyond it on the far shoreline the silhouette of an old Kerala mosque with tiered sloping tiled roofs (no dome, no minaret) and a single warm lit window, coconut palm silhouettes, a thin natural crescent moon high left, a few stars, gold lantern reflections on still dark water; the upper 55% is open dark emerald night sky, empty and calm for text" |
| 5 | `event-arch-cornice` | Event top edge | 16:9 → 900w | yes | O + "a wide horizontal cornice of five small cusped multifoil Islamic arches in a row, carved and gilded antique brass, a tiny brass bell-drop finial hanging from each arch point, symmetrical, front view, much wider than tall" |
| 6 | `event-islimi-corner` | Event corner, mirrored | 1:1 → 300w | yes | O + "a corner ornament of an Islamic islimi split-palmette vine in antique gold growing from a small 8-point star, scrolling along two edges of a right angle, designed for the top-left corner of a frame" |
| 7 | `date-plaque` | Event date plaque | 1:1 → 320w | yes | O + "a brass plaque shaped as an 8-point khatam star (two overlapping squares) with a raised engraved border and a smooth plain flat dark-emerald enamel centre left completely empty, front view, centred" |
| 8 | `motif-mylanchi` | Mylanchi motif | 4:3 → 420w | yes | O + "a small still-life group: a fresh sprig of green henna (mylanchi) leaves, a small carved stone bowl of ground green henna paste, and a round wooden duff frame drum with brass jingles leaning behind; no hands" |
| 9 | `motif-nikah` | Nikah motif | 4:3 → 420w | yes | O + "a small still-life group: a pierced brass lantern glowing warm amber standing inside a carved teak arched window frame, and in front a small Kerala brass-bound wooden jewel box with its lid open and a gold necklace draped over its edge" |
| 10 | `motif-walima` | Walima motif | 4:3 → 420w | yes | O + "a small still-life group: a large round brass dum biryani pot with its lid sealed by a ring of baked dough, a clear glass of amber sulaimani tea, and a small brass plate of dates" |
| 11 | `motif-khatam` | Fallback motif | 1:1 → 360w | yes | O + "an ornate brass 8-point khatam star rosette with interlaced strapwork and small pierced openings, a soft warm lantern glow behind its centre, front view" |
| 12 | `rsvp-attar-header` | RSVP header | 16:9 → 720w | yes | O + "a small still-life on a thin carved gilded teak ledge: a cut-glass attar perfume bottle with a tall gold stopper and a small brass bukhoor incense burner on a footed base, centred side by side, the ledge spans the width" |
| 13 | `closing-lattice-window` | Closing scene | 9:16 → 1080w | no | S + "an interior view of a carved dark teak lattice window of an old Kerala Muslim house at the hour before dawn, the window occupying the lower 55% of the frame with an 8-point star opening at its centre, a single lit pierced brass lantern hanging inside on a chain, beyond the lattice a deep emerald sky warming to a faint gold dawn at the horizon; the upper 40% is a calm dark wall in shadow, empty, for text" |

Kept as CSS/SVG: dividers, girih knot connector, countdown star plaques and chain rail, RSVP jaali arch frame and answer tiles, stitch borders, smoke curl, opening names ornament.

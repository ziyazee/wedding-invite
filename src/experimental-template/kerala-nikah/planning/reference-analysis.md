# `kerala-nikah` — Reference Analysis, Multi-Plane Parallax Architecture & Asset Manifest

- **Template**: `kerala-nikah` · **Route**: `/experimental/kerala-nikah` · **Prefix**: `kn` · **Component**: `KeralaNikah`
- **Tradition**: **Kerala Muslim / Mappila Nikah** (Malabar Shafi'i Sunni coastal *tharavadu* heritage — Kuttichira/Kozhikode, Thalassery, Kannur, Ponnani).
- **Strict Guardrails**:
  1. **Islamic aniconism**: Zero human figures, faces, hands, animals, birds, elephants, peacocks, or fish in any generated or vector asset.
  2. **Zero Hindu Kerala puja symbols**: No *nilavilakku* standing oil lamp, no *nirapara*, no *pookalam/kolam*, no *thulasi thara*, no temple *gopurams*, no stepped temple-triangle *kasavu* borders.
  3. **Zero Mughal/North Indian tropes**: No white marble onion domes, no sandstone *jharokhas*, no Urdu Nastaliq script, no *sehra/baraat/chooda/kalire*.
  4. **Sacred Arabic text**: Live Unicode (`Scheherazade New` / `Amiri`, `dir="rtl" lang="ar"`) only — never baked into raster prompts, never character-split, placed respectfully at `opening` top crest (*Bismillah*), section crests (*Ma Sha' Allah*, *In Sha' Allah*, *Ahlan wa Sahlan*), and `closing` (*Prophetic Nikah Dua*).

---

## 1. Structural & Multi-Plane Parallax Benchmark (`punjabi-heritage` → `kerala-nikah`)

### 1.1 What `punjabi-heritage` established (seen in codebase)
From inspecting `src/experimental-template/punjabi-heritage/`:
- **Multi-plane painted staging**: Instead of a flat single JPEG, `punjabi-heritage` splits its scenic bookends into two painted plates — a **far plate** (`opening-far.jpg`, `closing-far.jpg` — opaque 1080×1920 sky + distant landscape) and a **near architectural frame** (`opening-near.webp`, `closing-near.webp` — transparent 1080×1920 archway keyed from `#0057FF` so the doorway/arch interior and sky window are crisp alpha).
- **Time-eased depth engine (`core/useDepthParallax.ts`)**: Elements tagged with `data-depth="<speed>"` shift smoothly via `--kn-depth` (`transform: translate3d(0, var(--kn-depth), 0)`), blended exponentially in time (`1 - Math.exp(-dt / 70)`) and gated by `IntersectionObserver` + `prefers-reduced-motion`. Positive `data-depth` lags behind scroll (distant planes); negative `data-depth` moves slightly ahead of scroll (foreground accents).
- **Content-flexible cards with overhanging craft objects**: Family and Celebration cards use CSS handloom panels (`gradient + hairline border`) topped with an overhanging crest/toran and CSS-mirrored L-corners so cards expand gracefully for any name/address length or event count.

### 1.2 Elevating Parallax Across All 6 Sections for `kerala-nikah`

Per the user's explicit brief (*"build the whole template and we need parallax motion"*), `kerala-nikah` extends `useDepthParallax` across **every section** — creating continuous coastal spatial depth from the *poomukham* verandah out to the *kayal* backwater:

| Section | Far Plane (`+depth`, slower) | Mid Plane (`0` to `+0.08`) | Near / Foreground Plane (`-depth`, faster) |
|---|---|---|---|
| **1. `opening`** (`origin="top"`, `clamp="1200"`) | `opening-far.jpg` (`data-depth="0.38"`): golden-apricot Malabar coastal sky, tranquil *kayal* backwater lagoon, leaning *thengu* coconut palms & distant Beypore *uru* dhow silhouette | Live *Bismillah*, couple names, ornament & date (`data-depth="0.10"`) anchored inside the calm sky band | `opening-near.webp` (`data-depth="0.24"`): carved *veeti* rosewood *poomukham* verandah pillars, sloped Mangalore *odu* tile eaves, pierced *mukhappu* brackets, *mulla* jasmine festoons, *charupadi* bench, brass *thookkuvilakku* lanterns & *chenkallu* laterite threshold |
| **2. `couple`** | Subtle geometric 8-point *khatam / azhi* timber lattice watermark (`data-depth="0.09"`) | Two content-flexible *tharavadu* Family cards (`data-depth="0"`) with `family-mukhappu-crest.webp` + mirrored `family-mulla-corner.webp`, linked by carved *khatam* SVG connector (`مَا شَاءَ اللَّهُ`) | Full-bleed overhanging `couple-kasavu-valance.webp` (`data-depth="-0.05"`) at top edge + drifting *mulla* buds |
| **3. `countdown`** | `countdown-nadumuttam-dusk.jpg` (`data-depth="0.12"`): Malabar *nadumuttam* inner courtyard with teak columns, clay-tile eaves & amber hanging lanterns around a calm *chunam* lime wall | 4 custom `countdown-azhi-plaque.webp` coffered rosewood & brass plaques (`data-depth="-0.03"`) + drawn-on *khatam* brass rail | Rising warm amber lantern motes (`AmbientLayer`) |
| **4. `celebrations`** | Marginal *kasavu* & spice-vine vertical watermarks (`data-depth="0.08"`) | Dynamic stack of *tharavadu* niche event cards (`data-depth="0"`), each with `celebration-mulla-toran.webp`, mirrored `celebration-corner.webp`, octagonal `date-plaque.webp`, and matched still-life motif (`motif-*.webp` at `data-depth="-0.03"`) | Gently swaying *mulla* jasmine & cardamom sprites in margins |
| **5. `rsvp`** | `rsvp-tableau.webp` *poomukham* hospitality still life (`data-depth="0.06"`) above the form | Calm *chunam* & *kasavu*-bordered reply ledger (`data-depth="-0.02"`) — interactive inputs remain rock-steady for usability | Soft lantern glow & drifting *mulla* petals |
| **6. `closing`** | `closing-far.jpg` (`data-depth="0.14"`): deep honey-apricot sunset over mirror-still *kayal* waters & coconut-palm silhouettes | `closing-near.webp` (`data-depth="0.06"`): open carved Malabar teak & laterite waterfront pavilion arch draped in *kasavu* silk, *mulla* strands & lit brass lanterns | Prophetic *Nikah Dua*, *"Dua vasiyyathode"*, couple sign-off & date (`data-depth="-0.03"`) floating in the clear sky arch |

**Reduced Motion Contract**: When `ctx.reducedMotion` is `true`, `useDepthParallax` writes `0px` immediately, all GSAP timelines/scroll reveals render in their final visible state, SVG dividers appear fully drawn, and `AmbientLayer` renders zero particles.

---

## 2. Viewport Crop & Quiet-Band Math (`390×844` Mobile Frame)

### 2.1 Crop & Parallax Bleed Calculation
- **Source canvas for full scenes**: Generate at `9:16`, export `1080×1920` (`.jpg` for opaque far plates, `.webp` alpha for near frames).
- **Horizontal crop at `390×844`**: With `object-fit: cover`, height scales by `844 / 1920 = 0.4396`, giving rendered width `475px` (`42.4px` cropped on left and right = **8.9% per side**).
- **Parallax vertical travel reserve**: Far/near plates render with `inset: -8% 0` (`height: 116%`) so `data-depth` shifts up to `±65px` never reveal a raw top or bottom edge.
- **Safe composition rule**: Keep essential side framing pillars within source `x: 10%–22%` and `x: 78%–90%`, leaving the central **`x: 22%–78%`** completely open in near frames!

### 2.2 Opening Scene Bands (`opening-far.jpg` + `opening-near.webp`)

| Band | Viewport `y` | `opening-far.jpg` (Far Plate) | `opening-near.webp` (Near Verandah Frame) | Live Text Layer? |
|---|---|---|---|---|
| **A. Eaves & Mukhappu Crown** | `0%–16%` | Warm apricot zenith sky `#EAA554` | Sloped terracotta Mangalore clay-tile (*odu*) verandah eaves across the top with carved dark Malabar *veeti* wood *mukhappu* brackets at corners and a delicate *mulla* jasmine festoon swagging to `y ≈ 14%` at quarter points (`y ≈ 9%` at centre). Two small brass *thookkuvilakku* lanterns hang on chains at `x ≈ 15%` and `x ≈ 85%` (`y: 12%–24%` edges only). | **No** |
| **B. Luminous Sky Quiet Band** | `17%–47%` (`x: 18%–82%`) | **Completely open, calm coastal golden-hour sky**: smooth vertical gradient on cotton-rag tooth from `#F3CA88` (`y: 17%`) → `#FBF0D9` (`y: 24%–41%`, brightest ivory-gold band) → `#F4CFA0` (`y: 47%`). **Zero clouds with hard edges, zero birds, zero foliage in centre.** | **100% transparent alpha (`#0057FF` keyed out)** between the carved *veeti* verandah columns (`x: 0%–15%` and `85%–100%`). | **YES**: Live Arabic *Bismillah* (`y: 18%–21%`), Groom & Bride names (`y: 23%–39%`), *khatam* rule (`y: 40%`), Date & Place (`y: 42%–46%`). |
| **C. Kayal Backwater & Verandah World** | `48%–87%` | Low emerald-olive coconut palm (*thengu*) bank at horizon (`y: 52%–60%`), a tiny distant wooden **Beypore *uru* dhow** silhouette (no people) at `x ≈ 64%, y ≈ 58%`, and tranquil **mirror-still golden-apricot *kayal* backwater** (`y: 58%–88%`) reflecting warm honey and olive-gold ripples. | Left & right verandah sides (`x: 0%–18%`, `82%–100%`): fluted dark *veeti* rosewood columns on laterite bases and angled carved teak ***charupadi*** bench ends (`y: 64%–85%`). Stepped russet ***chenkallu* laterite** waterfront steps at `y: 79%–88%` holding a wide brass *uruli* of floating white *mulla* buds on the left step and a warm brass lantern on the right step. Centre (`x: 24%–76%, y: 48%–79%`) remains open to view the *kayal*! | **No** |
| **D. Threshold Plinth** | `88%–100%` | Covered by near threshold | Smooth warm dressed laterite-and-lime threshold step (`#DFC8A2` → `#C9AC80`) across `x: 22%–78%`, calm and uncluttered, with scattered *mulla* buds only at far corners. | **YES**: Scroll cue (`y ≈ 92%`). |

### 2.3 Countdown Quiet Band (`countdown-nadumuttam-dusk.jpg`)
- **Outer Frame (`x: 0%–17%`, `83%–100%`; `y: 0%–14%`; `y: 80%–100%`)**: Intimate Mappila *tharavadu* *nadumuttam* inner courtyard — sloped Mangalore clay-tile eaves along top (`y: 0%–13%`) with two hanging amber-glass brass *thookkuvilakku* lanterns near the side columns; fluted dark *veeti* wood pillars on *chenkallu* laterite plinths along the left and right edges; terracotta tile courtyard edge at bottom (`y: 82%–100%`) with a shallow bell-metal *uruli* of floating *mulla* jasmine on one side and folded ivory-gold *kasavu* cloth on the other (**zero *thulasi thara***!).
- **Central Quiet Band (`y: 16%–78%`, `x: 18%–82%`)**: Smooth, luminous burnished ***chunam* shell-lime plaster wall** (`#FBF6EC` → `#F1E4CC`, luminance variation `≤ 4%`), warmly washed by lantern light — housing *In Sha' Allah*, heading, the 4 `countdown-azhi-plaque.webp` plaques, and the *khatam* SVG rail.

### 2.4 Closing Quiet Band (`closing-far.jpg` + `closing-near.webp`)
- **`closing-far.jpg` (`y: 15%–58%`, `x: 16%–84%`)**: Vast, calm, luminous golden-cream coastal twilight sky (`#F4D69E` → `#FBF0D8` → `#EEBC7A`) above a low line of coconut palms (`y: 60%–68%`) and calm honey-gold *kayal* backwater (`y: 68%–100%`) reflecting the soft diffused coastal sun at the horizon (`y ≈ 62%`).
- **`closing-near.webp`**: Carved Malabar teak & laterite waterfront pavilion archway (`x: 0%–16%` and `84%–100%` jambs; `y: 0%–15%` clay-tile eaves & pierced *mukhappu* arch crown draped with ivory-gold *kasavu* silk and *mulla* jasmine strings; `y: 76%–100%` low *charupadi* / laterite sill with lit brass-and-amber-glass lanterns). Central arch window (`x: 16%–84%`, `y: 15%–76%`) is 100% transparent alpha.
- **Text placement**: Prophetic *Nikah Dua* (Arabic + English), *"Dua vasiyyathode"*, names, and date sit cleanly inside `y: 18%–56%` over the luminous sky, never touching the palm horizon or bottom lanterns.

### 2.5 Text Contrast Plan (WCAG AAA, Zero Heavy Scrim)

| Text Element | Ink Hex | Ground Hex | Contrast Ratio |
|---|---|---|---|
| Display Names & Primary Headings | **Veeti Rosewood `#2A1A12`** | Chunam Ivory `#FBF6EC` / Sky `#FBF0D9` | **≈ 14.2 : 1** |
| Sacred Live Arabic (*Bismillah*, *Dua*) | **Palakka Deep `#103B24`** or **`#2A1A12`** | `#FBF0D9` / `#FBF6EC` | **≈ 11.6 : 1** |
| Body Copy & Family Lineage | **Carved Teak `#4C2F1E`** | `#FBF6EC` / `#F3EAD8` | **≈ 8.8 : 1** |
| Engraved Small Caps & Dates | **Vettila Brass `#856118`** or **Palakka `#1B5E3A`** | `#FBF6EC` | **≈ 5.6 : 1 – 7.8 : 1** |
| Decorative Hairlines & SVG Rules | **Kasavu Gold `#C89B3C`** | `#FBF6EC` | Decorative only |

---

## 3. Rendering Style DNA & `#0057FF` Chroma-Key Engineering

### 3.1 Painterly Medium & Finish
- **Medium**: Rich heritage illustration in **opaque gouache and egg tempera on warm hand-toned cotton-rag paper** with fine cold-press tooth.
- **Edgework**: Fine tonal pigment edges (`~1px` at `1080w`) in darker shades of each local material — rosewood `#24140D`, laterite `#6E2C16`, antique brass `#6B4C12`, palakka leaf `#0F3822`, jasmine warm-ivory `#C9BEA6`. **Zero black comic outlines, zero 3D CGI gloss, zero photorealistic camera blur.**
- **Lighting**: Post-monsoon Malabar coastal golden hour (`5:15 PM`), warm honey-apricot sunlight + soft amber glow from faceted brass verandah lanterns.

### 3.2 Strict Chroma-Key (`#0057FF`) Color Separation
Every transparent `.webp` asset is generated against flat `#0057FF` (`Hue 220°`) and processed with `workflow/tools/key.py`:
1. **Zero blue/cyan/teal/purple/cool-grey**: Banned across **all** assets (opaque and transparent alike).
2. **Warm Emerald Rule**: Every green (*palakka* cabochons, betel leaves, cardamom pods, henna leaves, coconut fronds) must stay strictly in **warm yellow-undertone botanical emerald / olive (`Hue 85°–148°`, e.g. `#1B5E3A`, `#2E6F40`, `#587A2F`)**, where `Green >> Blue`. Never allow blue-green teal (`Hue > 160°`).
3. **Warm Lantern Glass & Mulla Buds**: Lantern panes are warm honey-amber (`#FFE39E` / `#E59A46`), never clear/white/blue glass. *Mulla* jasmine petals are warm cream-ivory (`#FFF9EB` shaded with `#E2D4B7`), never cool grey-white (`#E8EEF5`) which catches blue spill.

### 3.3 Shared Prompt Style Block (`+ STYLE`)

> **STYLE:** Rich painterly Malabar Kerala heritage illustration in opaque gouache and egg tempera on warm hand-toned cotton-rag paper with fine cold-press tooth. Matte opaque colour planes modelled with soft two-to-three-step tonal shading and subtle dry-brush texture; fine tonal pigment edges in darker shades of each local material; no black outlines, no comic linework, no 3D render, no plastic CG gloss, no photorealism, no lens flare, no god rays. Warm post-monsoon Malabar coastal golden-hour light, soft warm umber shadows (#4C2F1E), darkest tone deep rosewood (#2A1A12), never pure black. Palette: chunam shell-lime ivory #FBF6EC, carved Malabar veeti rosewood #2A1A12 and teak #5C3A24, russet chenkallu laterite stone and Mangalore clay roof tiles #9E472A, kasavu zari gold #C89B3C with warm chalky highlights #F2D68A, warm yellow-undertone palakka leaf-emerald #1B5E3A and olive-emerald foliage #3D6E38, mulla jasmine cream-white #FFF9EB with warm sand shadows #DFD0B4, sulaimani honey-amber lantern glow #E59A46. Strictly NO blue, cyan, turquoise, teal, indigo, violet or cool grey anywhere. Strictly aniconic Malabar Muslim heritage: NO people, NO faces, NO hands, NO animals, NO birds, NO elephants, NO peacocks, NO Hindu standing nilavilakku oil lamps, NO deities, NO temple spires, NO white marble onion domes, NO text, NO letters, NO Arabic calligraphy, NO numbers, NO watermark, NO border.

### 3.4 Shared Chroma-Key Block (`+ KEY`, append to all transparent assets)

> **KEY:** Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with no gradient, no paper texture on the blue, no vignette, no floor, no horizon, no cast shadow and no reflection on the blue. Crisp clean silhouette edges with zero blue spill or fringe on the subject. All greens on the subject are warm yellow-toned leaf-emerald and olive (#1B5E3A, #3D6E38), containing zero cyan or blue. Leave at least 6% empty solid #0057FF margin on all sides unless specified as a full-frame archway.

---

## 4. Complete 17-Asset Manifest & Ready-to-Use Generate Image Prompts

| # | Filename | Section & Parallax Role | Type | Export Size | Budget |
|---|---|---|---|---|---|
| 1 | `opening-far.jpg` | `opening` far plane (`data-depth="0.38"`) | Opaque `9:16` JPG | `1080×1920` | `≤ 400 KB` |
| 2 | `opening-near.webp` | `opening` near verandah frame (`data-depth="0.24"`) | Transparent `9:16` WebP | `1080×1920` | `≤ 420 KB` |
| 3 | `couple-kasavu-valance.webp` | `couple` overhanging top valance (`data-depth="-0.05"`) | Transparent WebP | `1200×420` | `≤ 240 KB` |
| 4 | `family-mukhappu-crest.webp` | `couple` family card top crest | Transparent WebP | `720×380` | `≤ 180 KB` |
| 5 | `family-mulla-corner.webp` | `couple` family card L-corner (CSS-mirrored) | Transparent WebP | `400×400` | `≤ 130 KB` |
| 6 | `countdown-nadumuttam-dusk.jpg` | `countdown` courtyard scene (`data-depth="0.12"`) | Opaque `9:16` JPG | `1080×1920` | `≤ 400 KB` |
| 7 | `countdown-azhi-plaque.webp` | `countdown` unit plaque (×4) | Transparent WebP | `240×320` | `≤ 65 KB` |
| 8 | `celebration-mulla-toran.webp` | `celebrations` event card top edge | Transparent WebP | `960×280` | `≤ 180 KB` |
| 9 | `celebration-corner.webp` | `celebrations` event card bottom corner (mirrored) | Transparent WebP | `340×340` | `≤ 110 KB` |
| 10 | `motif-nischayam.webp` | `celebrations` motif 1: *Nischayam / Kurukkalyanam* | Transparent WebP | `320×320` | `≤ 90 KB` |
| 11 | `motif-mailanchi.webp` | `celebrations` motif 2: *Mailanchi Raavu* | Transparent WebP | `320×320` | `≤ 90 KB` |
| 12 | `motif-nikah.webp` | `celebrations` motif 3: *The Nikah* | Transparent WebP | `320×320` | `≤ 90 KB` |
| 13 | `motif-salkaram.webp` | `celebrations` motif 4: *Nikkah Virunnu / Salkaram* | Transparent WebP | `320×320` | `≤ 90 KB` |
| 14 | `date-plaque.webp` | `celebrations` octagonal date medallion | Transparent WebP | `240×240` | `≤ 70 KB` |
| 15 | `rsvp-tableau.webp` | `rsvp` hospitality header tableau (`data-depth="0.06"`) | Transparent WebP | `900×640` | `≤ 220 KB` |
| 16 | `closing-far.jpg` | `closing` far backwater sunset (`data-depth="0.14"`) | Opaque `9:16` JPG | `1080×1920` | `≤ 400 KB` |
| 17 | `closing-near.webp` | `closing` near pavilion arch (`data-depth="0.06"`) | Transparent `9:16` WebP | `1080×1920` | `≤ 380 KB` |

---

### Prompt 1 — `opening-far.jpg` (Opening Far Plate, Opaque `9:16`)
> Vertical 9:16 painted Malabar Kerala coastal backwater landscape at golden-hour twilight, designed as a serene far background plate. From the top down to 50% of the image height, a vast, completely empty, calm, luminous coastal evening sky: a smooth vertical gradient from warm apricot-gold (#EAA554) near the top to pale luminous chunam cream-gold (#FBF0D9) across the entire 18% to 45% height band, softening to warm honey-peach (#F4CFA0) near the horizon, with only the finest cotton-rag paper tooth and zero clouds, zero sun disc, zero birds and zero branches in the sky. Along the low horizon between 52% and 60% height, a distant lush shoreline of warm olive-emerald coconut palms (#2E5E36) in soft golden haze, and on the water near the right-centre horizon a tiny distant traditional wooden Beypore uru dhow boat silhouette with furled sail and no people. From 58% to the bottom of the frame, mirror-still Malabar kayal backwaters reflecting liquid apricot-gold, champagne cream and soft warm olive-gold ripples, with zero blue or cyan anywhere in water or sky. Calm, expansive, atmospheric depth. + STYLE

### Prompt 2 — `opening-near.webp` (Opening Verandah Archway Frame, Transparent `9:16`)
> Vertical 9:16 architectural foreground frame looking outward from the shaded poomukham verandah of a grand ancestral Malabar Muslim tharavadu mansion, painted around a large solid pure electric blue (#0057FF) central opening that will be chroma-keyed transparent. Across the top 14% of the frame, sloped russet terracotta Mangalore clay roof tiles (#9E472A) overhang a carved dark Malabar rosewood (#2A1A12) timber lintel with pierced wooden mukhappu corner brackets, draped with a delicate swag of cream-white mulla jasmine garlands (#FFF9EB) rising highest in the middle. Along the left and right edges only (occupying no more than 16% width on each side, slightly inset from the outer frame), fluted dark carved Malabar teak verandah pillars rest on dressed russet laterite plinths, with angled carved wooden charupadi verandah bench ends at the lower sides, and one six-sided antique brass hanging verandah lantern with warm glowing amber glass (#FFE39E) suspended on a brass chain near each upper side pillar. Across the bottom 18% of the frame, three wide warm russet laterite stone steps lead down to a smooth pale sandstone-and-lime threshold slab at the very bottom; on the left step rests a shallow circular bell-metal uruli bowl filled with floating cream-white jasmine buds (no flames or wicks), and on the right step sits a small chased brass panineer rosewater sprinkler. The entire central window from 14% to 80% height and 16% to 84% width is completely empty solid flat #0057FF blue with crisp inner timber and garland silhouettes and zero blue spill. Symmetrical, grand coastal Kerala carpentry. + STYLE + KEY *(exception: outer architectural frame meets top, bottom, and side edges cleanly while the central window is pure flat #0057FF).*

### Prompt 3 — `couple-kasavu-valance.webp` (Couple Top Signature Valance, Transparent)
> Wide horizontal decorative valance for the top edge of an invitation page: a slim antique brass rod across the full width from which an unbleached cream Malabar kasavu handloom silk cloth (#F3EAD8) is draped in three graceful shallow swags, woven with flat burnished gold zari borders (#C89B3C) and narrow warm palakka leaf-emerald pinstripes (#1B5E3A), with zero stepped triangles; following the swags are lush braided garlands of cream-white mulla jasmine buds; at the far left and far right ends only, ornate six-sided antique brass pendant lanterns with warm amber glass and gold zari silk tassels hang about twice as deep as the shallow centre swag (centre drop under 28% of image height). Front view, strictly symmetrical. + STYLE + KEY

### Prompt 4 — `family-mukhappu-crest.webp` (Family Card Overhanging Top Crest, Transparent)
> Symmetrical miniature Malabar tharavadu architectural gable crest: a shallow triangular carved dark Malabar rosewood (#2A1A12) mukhappu bargeboard arch crowned with a narrow ridge of terracotta Mangalore clay tiles (#9E472A) and a small turned antique brass lotus-bud finial; the recessed timber tympanum features delicate pierced geometric eight-point khatam star wooden latticework backed by warm kasavu gold (#C89B3C) and deep palakka emerald (#1B5E3A) inlay; the bottom edge of the wooden lintel is perfectly straight and flat, with graceful horizontal sprays of cream-white mulla jasmine buds and warm green Malabar cardamom pods extending outward along the base on both sides. Front view. + STYLE + KEY

### Prompt 5 — `family-mulla-corner.webp` (Family Card L-Corner, Transparent `1:1`)
> L-shaped botanical and metalwork corner ornament for the top-left corner of a card: anchored at the top-left corner point by an ornate miniature chased antique brass panineer rosewater flask boss set with one oval warm leaf-emerald palakka cabochon (#1B5E3A) in a 22k gold bezel; extending horizontally along the top edge to the right and vertically down the left edge are tapering sprays of tightly strung cream-white mulla jasmine buds, small warm green cardamom pods, and delicate gold filigree mullamottu buds, with a short cream-and-gold kasavu silk tassel hanging on the left. The inner quadrant (x > 30%, y > 30%) is completely empty solid #0057FF blue. + STYLE + KEY

### Prompt 6 — `countdown-nadumuttam-dusk.jpg` (Countdown Courtyard Backdrop, Opaque `9:16`)
> Vertical 9:16 painted interior of a serene Malabar Muslim tharavadu nadumuttam courtyard at warm golden dusk. Across the top 13% of the frame, sloped russet terracotta Mangalore clay roof tiles overhang a carved dark teak eaves beam with a light string of cream-white jasmine buds. Along the far left and far right edges only (each taking no more than 17% of the width), fluted dark Malabar rosewood pillars stand on low russet laterite stone plinths, with one hanging six-sided antique brass lantern with warm glowing amber glass near each upper pillar. Along the bottom 18% of the frame, a warm terracotta-tiled courtyard ledge holds a wide bell-metal uruli vessel of floating white jasmine blossoms in the lower-left corner and folded cream-and-gold kasavu silk beside a small brass rosewater flask in the lower-right corner (no central pedestal, no standing oil lamps). The entire central expanse from 16% to 78% height and across the middle 66% width is a single calm, smooth, plain burnished chunam shell-lime plaster wall in warm luminous ivory (#FBF6EC to #F1E4CC), completely free of niches, carvings, windows or shadows, softly washed by warm lantern light. Symmetrical, hushed, architectural. + STYLE

### Prompt 7 — `countdown-azhi-plaque.webp` (Countdown Unit Plaque, Transparent `3:4`)
> Single upright architectural plaque inspired by a Malabar tharavadu window frame: an arched coffered frame of dark carved Malabar rosewood (#2A1A12) with a gently cusped top arch, a fine inner raised kasavu gold rim (#C89B3C), four tiny round brass corner bosses, and a small turned brass finial at the crown; the inner face occupying at least 72% of the plaque is a completely smooth, flat, plain warm chunam ivory panel (#FBF6EC) with zero pattern, zero carving and zero text. Front view, strictly symmetrical. + STYLE + KEY

### Prompt 8 — `celebration-mulla-toran.webp` (Celebrations Event Card Top Toran, Transparent)
> Horizontal Malabar festive doorway festoon: a slim antique brass rod across the width wrapped densely in braided cream-white mulla jasmine garlands (#FFF9EB), small warm coral-rose buds, and fresh warm-green betel leaves (#3D6E38); suspended below the rod are seven evenly spaced short vertical strands of jasmine buds, each ending in a tiny antique brass bell, with the central strands shortest and the two outer ends finished with longer cream-and-gold kasavu zari tassels. Front view, symmetrical. + STYLE + KEY

### Prompt 9 — `celebration-corner.webp` (Celebrations Bottom-Left Card Corner, Transparent `1:1`)
> Bottom-left corner ornament for an invitation card: a neat cluster at the bottom-left corner of cream-white mulla jasmine blooms, two warm terracotta-rose buds, and warm green Malabar cardamom pods with slender olive-emerald leaves tapering upward along the left edge and outward along the bottom edge, tied at the corner with a flat burnished kasavu gold-zari ribbon bow (#C89B3C). The upper-right interior (x > 32%, y < 68%) is completely empty solid #0057FF blue. + STYLE + KEY

### Prompt 10 — `motif-nischayam.webp` (Event Motif 1 — *Nischayam & Kurukkalyanam*, Transparent `1:1`)
> Small painted Malabar Muslim engagement still life centred in a square frame at three-quarter front view: an ornate octagonal cast-brass vettila chellam betel-and-spice box resting beside a small hammered brass dish of glossy dark brown dates and almonds, and a waisted glass of clear golden-amber sulaimani spiced tea with a thin lemon slice nestled inside a filigree antique brass holder, accented with three green cardamom pods and fresh warm-green betel leaves on a small folded cream-and-gold kasavu cloth. + STYLE + KEY

### Prompt 11 — `motif-mailanchi.webp` (Event Motif 2 — *Mailanchi Raavu*, Transparent `1:1`)
> Small painted Malabar henna-night still life centred in a square frame at three-quarter front view: a shallow hammered bell-metal brass bowl filled with smooth olive-green mailanchi henna paste, surrounded by fresh warm-green henna leaf sprigs, a coiled snow-white mulla jasmine garland, and a stack of four chiselled 22k gold Malabar vala bangles resting beside the bowl. Strictly NO hands, NO fingers, NO human figures. + STYLE + KEY

### Prompt 12 — `motif-nikah.webp` (Event Motif 3 — *The Nikah*, Transparent `1:1`)
> Small painted Malabar Muslim Nikah still life centred in a square frame at three-quarter front view: a folded luminous cream handloom kasavu silk cushion with flat gold zari borders holding a traditional 22k gold Malabar mahar necklace and a palakka necklace set with oval warm leaf-emerald cabochons (#1B5E3A) and tiny gold jasmine buds (zero figurative or deity pendants), beside a rolled ivory parchment marriage scroll tied with gold cord (zero visible writing) and a faceted amber-and-brass attar perfume vial. + STYLE + KEY

### Prompt 13 — `motif-salkaram.webp` (Event Motif 4 — *Nikkah Virunnu & Puyyapla Salkaram*, Transparent `1:1`)
> Small painted Malabar wedding feast hospitality still life centred in a square frame at three-quarter front view: a wide-bellied hammered copper-and-brass Malabar dum biriyani chembu pot with a fitted brass lid tied with a clean cream cloth band, beside a tall slender chased brass panineer chembu rosewater sprinkler and a brass plate holding golden lacy muttamala sweet threads and dates. + STYLE + KEY

### Prompt 14 — `date-plaque.webp` (Celebrations Octagonal Date Medallion, Transparent `1:1`)
> Single symmetrical octagonal medallion plaque: an outer carved dark Malabar rosewood (#2A1A12) border inlaid with an inner geometric ring of alternating warm leaf-emerald (#1B5E3A) and burnished kasavu gold (#C89B3C) lozenges, framing a large smooth, flat, plain warm chunam ivory octagonal centre (#FBF6EC) occupying at least 65% of the width, with zero pattern or text inside. Front view. + STYLE + KEY

### Prompt 15 — `rsvp-tableau.webp` (RSVP Header Hospitality Tableau, Transparent)
> Symmetrical Malabar tharavadu verandah hospitality still life: across the lower centre, the polished carved dark rosewood surface of a traditional charupadi bench and brass-bound heirloom wooden chest forms a calm horizontal ledge; arranged symmetrically upon it are a slender chased antique brass panineer chembu rosewater sprinkler at centre-left, a faceted amber-glass attar dani perfume flask and ornate brass vettila chellam box at centre-right, a shallow bell-metal uruli bowl with floating white mulla jasmine buds at the exact centre front, and two steaming golden-amber sulaimani tea glasses in brass filigree holders; flanking the far left and far right are two antique brass verandah lanterns on low carved wooden stands with warm amber glass glow, linked across the top by a gentle swag of cream-white mulla jasmine garlands. Leave the bottom 15% empty solid #0057FF blue. Front view. + STYLE + KEY

### Prompt 16 — `closing-far.jpg` (Closing Far Sunset Plate, Opaque `9:16`)
> Vertical 9:16 painted view of a tranquil Malabar coastal kayal backwater at deep golden-apricot sunset, designed as a serene far background plate. From 14% to 58% of the image height and across the entire central width, a vast, completely empty, calm, luminous golden-cream twilight sky (#F4D69E blending into #FBF0D8 in the centre and warm apricot #EEBC7A near the horizon) with fine paper tooth and zero clouds, zero birds and zero branches. Along the low horizon at 60% to 67% height, a peaceful silhouette of leaning coconut palms along a distant island bank, where a soft diffused warm honey sun glow meets the horizon without flare. Below 67% height, calm mirror-like kayal backwaters reflecting liquid amber, peach and warm olive-gold ripples, with zero blue or cyan anywhere. Serene, poetic, luminous. + STYLE

### Prompt 17 — `closing-near.webp` (Closing Waterfront Pavilion Archway, Transparent `9:16`)
> Vertical 9:16 architectural foreground frame looking outward through an open waterfront Malabar tharavadu pavilion archway at sunset, painted around a large solid pure electric blue (#0057FF) central arch opening to be chroma-keyed transparent. Across the top 15% of the frame, sloped russet Mangalore clay roof tiles and a carved dark Malabar teak cusped arch crown draped with a cream-and-gold kasavu silk cloth (#F3EAD8 with #C89B3C gold border) and hanging strands of cream-white mulla jasmine buds down both side jambs. Along the left and right edges only (each about 16% of the width), carved dark rosewood pillars rest on a low russet laterite stone parapet sill spanning the bottom 20% of the frame; resting along the low sill are four small six-sided antique brass lanterns with warm glowing amber glass panels and a brass plate of white jasmine buds at the corner. The entire central archway opening from 15% to 78% height and 16% to 84% width is completely empty solid flat #0057FF blue with crisp edges and zero blue spill. Symmetrical, warm, welcoming. + STYLE + KEY *(exception: outer pavilion arch frame meets outer canvas edges cleanly while the central archway opening is pure flat #0057FF).*

---

## 5. Post-Generation & QA Verification Checklist
1. **Quiet-band luminance audit**: Verify `opening-far.jpg` (`y: 17%–47%`), `countdown-nadumuttam-dusk.jpg` (`y: 16%–78%, x: 18%–82%`), and `closing-far.jpg` (`y: 15%–58%`) are smooth and calm before wiring CSS offsets.
2. **Chroma-key & despill (`key.py`)**: Sample actual border RGB on every `#0057FF` render, soft-key, despill, crop transparent ornaments to tight alpha bounds (`opening-near.webp` and `closing-near.webp` preserve full `1080×1920` alignment with their far plates!), and verify zero blue fringe over both `#FBF6EC` and `#2A1A12`.
3. **Parallax edge safety**: Scroll from top to bottom at `390×844` verifying `-8%` vertical bleed prevents any gap between `far` and `near` plates at max scroll velocity.
4. **Aniconic & sacred-text audit**: Zero living beings in any raster/SVG; live Unicode Arabic rendered intact without letter-splitting or tracking distortion.

# `royal-hindu` — Reference Analysis, Multi-Plane Parallax Spec & Asset Manifest

Template: `royal-hindu` · Route: `/experimental/royal-hindu` · Prefix: `rh` · Architecture: `_golden` plug-in system + `useDepthParallax` multi-plane theatre.
Tradition: **Pan-Indian Royal Hindu Wedding (*Shubh Vivah*)** at ***Godhuli Vela*** (auspicious golden-to-crimson sunset dusk).
Opening media: **Generated 3-plane painterly parallax stage** (`opening-far-sarovar.jpg` + `opening-mid-mandapa.webp` + `opening-near-torana.webp`, image mode with slow camera push and zero tap-gate friction).

Sources inspected:
- `src/experimental-template/punjabi-heritage/core/useDepthParallax.ts`
- `src/experimental-template/punjabi-heritage/sections/opening/{index.tsx,opening.css}`
- `src/experimental-template/punjabi-heritage/planning/reference-analysis.md`
- `src/experimental-template/muslim-royal/sections/closing/index.tsx` & `muslim-royal/planning/reference-analysis.md`
- `src/experimental-template/parallax-lab/planning/style-dna.md`
- `src/experimental-template/workflow/tools/{key.py,audit.sh}`

Conventions: all coordinates are percentages of the **390×844 mobile viewport** (`y` from top, `x` from left) unless marked *source*. Hexes marked *(seen)* come from inspected repo builds; hexes marked *(target)* are binding specs for `royal-hindu`.

---

## 1. Codebase Parallax & Architectural Reference Analysis (`SEEN`)

### 1.1 How `useDepthParallax.ts` Works (`SEEN` in `punjabi-heritage` & `muslim-royal`)
- Elements inside a `<section ref={sectionRef}>` declare `className="rh-depth"` and `data-depth="<speed>"`.
- CSS applies GPU-composited translation only:
  ```css
  .rh-depth {
    transform: translate3d(0, var(--rh-depth, 0px), 0);
    will-change: transform;
  }
  ```
- Scroll offset measurement:
  - `data-depth-origin="top"` (used on `opening`): `raw = -rect.top`, clamped to `[0, clamp]` (default `1200` on hero). Positive `data-depth` (`0.38`) makes far layers lag behind upward scroll (receding into distance), while smaller `data-depth` (`0.06`) keeps the foreground *torana* moving nearly 1:1 with the page — opening the gateway vertically as the guest scrolls!
  - Default `data-depth-origin="center"` (used on interior sections & `closing`): `raw = innerHeight / 2 - (rect.top + rect.height / 2)`, clamped to `[-clamp, +clamp]`. Positive `data-depth` (`0.12`–`0.20`) drifts background scenes gently, while negative `data-depth` (`-0.03` to `-0.05`) floats foreground valances, plaques, and sacred connectors slightly ahead of the card plane.
- Time-constant exponential smoothing (`blend = 1 - Math.exp(-dt / 70)`) ensures identical visual weight on 60Hz and 120Hz ProMotion displays, gated by `IntersectionObserver({ rootMargin: '120px 0px' })` and zeroed immediately under `prefers-reduced-motion: reduce`.

### 1.2 Critical Lesson from `muslim-royal` vs. `parallax-lab` (`SEEN` → Fixed in `TARGET`)
- **Failure mode (`SEEN` in `muslim-royal/sections/closing/index.tsx:39`):**
  > `/* One painted plate: moving a split sky/garden plate tore the horizon, so it drifts as a single piece. */`
  Auto-masking a single raster painting into "near" and "far" plates tears across any shared horizon or water line as soon as differential `translate3d` shifts them by 20–60px.
- **Paper-theatre solution (`SEEN` in `parallax-lab` → Upgraded for `royal-hindu`):**
  Every parallax plane must be **generated as an independent physical sheet** with intentional vertical overlap (`≥ 8%` overlap margin hidden behind the nearer architectural cut-out):
  1. **Far Plate (Opaque 9:16 JPG):** Complete sky + full *Padma-Sarovar* horizon + distant *chhatri* pavilions, overscaled slightly (`inset: -6% 0` or `height: 112%`) so vertical travel never exposes container edges.
  2. **Midground Plate (Chroma-keyed `#0057FF` → transparent WebP):** The four-pillared *Vivah Mandapa* on its *padma-pitha* plinth and stepped *ghat* base (`y 47–90%`), with `y 0–46%` completely transparent. Its bottom edge (`y 90%`) tucks cleanly behind the Near Plate's threshold slab (`y 88–100%`).
  3. **Near Foreground Frame (Chroma-keyed `#0057FF` → transparent WebP):** Full-perimeter *Rajmahal Torana* / *Jharokha* stone arch frame (`y 0–13%` crown, `x 0–13%` & `87–100%` pillars, `y 88–100%` carved threshold/diya sill). Because the solid stone sill covers the bottom edge of the Mid/Far plates, `0.38` vs `0.22` vs `0.06` differential scroll produces **true 3D camera depth with zero horizon tearing**.

---

## 2. Rendering Style DNA (`TARGET`)

### 2.1 Surface, Linework & Gouache Finish
- **Surface:** Hand-toned royal *Bhojpatra* cotton-rag paper (`#F6ECDA`) with fine cold-press mineral tooth (`±4%` warm luminance mottle in skies and limewash walls; subtle SVG `feTurbulence` paper grain on `.rh-page`).
- **Pigment & Linework:** Inspired by **Mewar/Kangra royal court miniature painting (*Rajput Kalam*)** fused with **Nathdwara *Pichwai* botanical lotus-pond richness**:
  - Crisp architectural stone drafting with **fine tonal burnt-sienna / rakta-chandan sable brush linework** (`#4A2518` on sandstone, `#5C141B` on crimson silk, `#6E4A18` on brass) — **never `#000000` black outlines**, never vector clip-art, never glossy 3D CGI.
  - Matte mineral-pigment gouache washes modelled in 2–3 controlled tonal steps with dry-brushstone/silk texture (`60%` court-miniature architectural clarity / `40%` lush *Pichwai* painterly depth).
  - Metallic accents rendered as **chalky burnished *kalabattu* gold leaf** (`#E6C274` highlight, `#C9963B` mid, `#8A5E1A` shadow), never chrome or neon yellow.

### 2.2 *Godhuli Vela* Lighting & Zero-Blue Guardrail
- **Lighting:** Auspicious sunset twilight (***Godhuli Vela***, ~6:00 PM). Low molten-gold sun behind the distant *sarovar* horizon backlights the upper sky in luminous champagne-apricot (`#F9E8C8` → `#F4CF92`) while upper sandstone cornices catch warm amber (`#E5C175`) and courtyard recesses glow with dozens of warm oil *diyas* (`#FFE49E` / `#E0A628`). No lens flares, no god-ray spikes across text bands, no HDR bloom.
- **Strict Zero-Blue Rule (`#0057FF` Pipeline + Cultural Separation):**
  - **Banned hues across ALL assets (opaque and transparent):** Blue, cobalt, navy, sapphire, indigo, cyan, cool teal, violet, and pure `#000000` black.
  - Water in the *Padma-Sarovar* reflects sunset amber, sindoor rose, and bronze-umber (`#5C2822`, `#8E442D`, `#C9823B`), never blue.
  - Foliage stays warm *amrapallava* olive-viridian (`#3D683C` / `#587D38`, hue `≤ 105°`).
  - Avian motifs use **ivory-and-gold *Hamsa* swans** (zero blue-necked peacocks).

### 2.3 Shared `STYLE` Prompt Block (Append to Every Asset Prompt)

> **STYLE:** Heirloom Indian royal court illustration blending Rajput palace miniature architectural clarity and Pichwai lotus-pond gouache richness on warm hand-toned cotton-rag paper (#F6ECDA) with fine cold-press mineral tooth. Matte opaque mineral-pigment gouache washes with subtle two-to-three-step tonal modelling and fine sable-brush pigment linework in deep rosewood-sienna (#4A2518) and antique bronze (#6E4A18) — never black outlines, never cartoon line art, never glossy 3D CGI, never photorealism, never plastic sheen, never lens flare or harsh god rays. Warm Godhuli sunset-twilight illumination with soft golden-amber rim light and gentle oil-diya glow (#FFE49E); warm shadows (#6E3520 to #2D1610), never pure black. Palette strictly confined to Dholpur terracotta sandstone (#B55A38) and Jaisalmer honey sandstone (#EAD8B8), kumkum sindoor crimson silk (#9E1B24), burnished zari gold leaf (#C9963B and #E6C274), kesariya saffron (#D96B27), haldi marigold gold (#E0A628), sacred pink padma lotus (#D67484), pearl ivory (#FBF4E6), and warm olive-viridian mango leaf (#3D683C). Strictly ZERO blue, cobalt, navy, cyan, teal, turquoise, indigo, or purple anywhere in the image. No people, no faces, no hands, no deities, no written text, no letters, no numerals, no calligraphy, no watermark, no border frame.

### 2.4 Shared `KEY` Prompt Block (Append to Every Transparent Cut-Out Prompt)

> **KEY:** Isolated on a perfectly flat, uniform, solid pure chroma-blue background, hex #0057FF, edge to edge, with zero gradient, zero paper texture on the blue, zero vignette, zero ground plane, zero cast shadow, and zero reflection onto the blue. Crisp, clean painted silhouette edges with zero blue spill, halo, or semi-transparent motion blur. The subject itself contains absolutely zero blue, cyan, teal, indigo, or cool grey pixels and zero mirror/glass reflections. Keep the entire subject fully inside the canvas with at least 6% clean #0057FF margin on required free edges.

---

## 3. Crop Math, Viewport Quiet Bands & Multi-Plane Parallax Spec

### 3.1 `1080×1920` on `390×844` Crop Math
- Opaque scenes and full-frame parallax plates export at **1080×1920** (`9:16`).
- Rendered at `390×844` with `object-fit: cover` (plus `inset: -6% 0` vertical parallax travel headroom = `945px` effective height → scale `0.492`, rendered width `531px`), horizontal crop is **`~13%` per side** in worst-case push (`scale: 1.05`).
- **Binding Safe Composition Box:** All structural side columns, *Purna Kalash* vessels, and *deepstambhas* that must stay visible on mobile sit inside **source `x 13%–87%`**; the central Safe Text Area sits inside **viewport `x 16%–84%`** (source `x 24%–76%`).

### 3.2 Section-by-Section Multi-Plane Parallax & Quiet-Band Blueprint

#### Section 1: `opening` — *Crossing the Rajmahal Torana at Godhuli Vela*
- **Parallax configuration:** `data-depth-origin="top"`, `data-depth-clamp="1200"`, plus a gentle `24s` slow breathing push (`scale: 1 -> 1.045`, `transform-origin: 50% 34%`).
- **Planes (back to front):**
  1. **`opening-far-sarovar.jpg`** (`z-index: 0`, `data-depth="0.38"`, opaque):
     - `y 0–13%`: Warm kesariya-apricot zenith (`#EAA05A` → `#F4CF92`).
     - **`y 14–45%, x 14–86%` (QUIET SKY BAND):** Smooth luminous champagne-gold *godhuli* sky (`#F5D7A1` → `#FBF0D9` at `y 22–38%` → `#F4CF96` at `y 45%`), luminance variance `≤ 5%`, zero clouds with hard edges, zero birds, zero spires.
     - `y 46–86%`: Distant palace *ghat* shoreline, two octagonal *amalaka-kalasha* domed *jal-chhatri* pavilions at `x 22%` and `x 78%`, and bronze-amber *Padma-Sarovar* water dotted with pink lotuses and golden sunset reflections.
     - `y 86–100%`: Deep bronze water base (hidden behind Near threshold).
  2. **`opening-mid-mandapa.webp`** (`z-index: 1`, `data-depth="0.22"`, transparent WebP):
     - **`y 0–47%`: 100% transparent alpha** (never approaches the sky text band!).
     - `y 48–90%, x 20–80%`: Elevated four-pillared sandstone *Vivah Mandapa* on a carved double-lotus *padma-pitha* plinth rising from the *sarovar* terrace, draped in sindoor-crimson *Banarasi kinkhwab* valances and *mogra* garlands, housing a serene golden *vedi* glow, with diya-lit stone steps descending toward the foreground.
  3. **`opening-near-torana.webp`** (`z-index: 2`, `data-depth="0.06"`, transparent WebP):
     - `y 0–13%`: Sculpted red-amber Dholpur sandstone *torana* cusped arch lintel festooned with *amrapallava* mango leaves, *gainda* marigolds, crimson roses, and 5 small hanging cast-brass *ghanti* bells (centre arch rises cleanly above `y 11%` so `॥ श्री गणेशाय नमः ॥` at `y 15%` has generous breathing room!).
     - `x 0–14%` & `x 86–100%` (source `x 11–23%` & `77–89%`), `y 10–89%`: Fluted *ghata-pallava* sandstone side pillars, twin brass *deepstambha* lamp towers (`y 56–86%`), and auspicious brass *Purna Kalash* sentinels (`y 74–89%`). **Central window `x 18–82%, y 13–88%` is 100% transparent.**
     - **`y 88–100%` (THRESHOLD SLAB QUIET BAND):** Smooth dressed honey-sandstone lotus-bordered threshold slab (`#EAD6B3` → `#D9BE91`), plain across `x 28–72%` for the `Scroll` indicator (`#2D1610` contrast `≈ 9.8:1`).
  4. **Protected Typography Plane (`z-index: 4`, no foreground obstruction):**
     - `y 15.5svh`: Sacred apex crest — inline gold SVG eight-petal *Ashtadala Kamal* seal with live Unicode `॥ श्री गणेशाय नमः ॥` (`Tiro Devanagari Sanskrit`, `15px`, `#8A5E1A` / `#9E1B24`, contrast `≈ 6.4:1` on `#FBF0D9`, uncropped, unrotated, `letter-spacing: 0`).
     - `y 20svh`: Eyebrow `SHUBH VIVAH` (`Forum`, `12px`, tracking `0.28em`, `#8A5E1A`).
     - `y 23–37svh`: `Raghav` & `Devika` (`Playfair Display` `500`, `clamp(36px, 10vw, 54px)`, `#2D1610` rosewood ink — **contrast `≈ 13.4:1`** on `#FBF0D9`, lifted with soft ivory glow `0 0 20px rgba(251, 244, 230, 0.85)`).
     - `y 38–43svh`: Drawn gold *padma* ornament rule + date (`Forum`, `14px`, `#4E261C`).
     - `y 92svh`: `Scroll` cue + animated vertical gold thread on the sandstone threshold slab.
  5. **Ambient Particles (`AmbientLayer`):** `diya-mote` (`rise`, lower zone, `lamp`) + `padma-petal` (`float`, margins, `lotus`). Zero sacred glyphs!

#### Section 2: `couple` — *The Royal Lagna Patrika (Shubh Parinay)*
- **Parallax configuration:**
  - Full-bleed top overhanging **`couple-kinkhwab-valance.webp`** (`data-depth="-0.04"`).
  - Subtle background SVG 16-petal *padma-mandala* watermark (`opacity: 0.05`, `data-depth="0.14"`).
  - Two content-flexible royal family cards (`#FBF4E6` silk-ivory panel + CSS double *Rajput hashiya* border in `#9E1B24` & `#C9963B`, never fixed raster frames) crowned with overhanging **`family-kalash-crest.webp`** (`data-depth="-0.02"`) and 4 CSS-mirrored **`family-padma-corner.webp`** pieces.
  - Between Groom (`Chi. Raghav`) and Bride (`Ayushmati Devika`) houses: **`couple-gathbandhan-knot.webp`** (`data-depth="-0.05"`) pairing the *Gathbandhan* silk knot and *Varmala* garland over the *Rigveda* 10.85.47 Sanskrit couple epigraph (`समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ ।`).
- **Particles:** `padma-petal` (`fall`, margins) + `mogra-bud` (`drift`, full, low count).
- **Divider:** Custom SVG `Divider.tsx` — symmetrical *Ashtadala Kamal* lotus mandala flanked by scrolling *bel* creepers and paired *kalasha* buds (`rh-draw`, `pathLength="1"`).

#### Section 3: `countdown` — *Godhuli Muhurat over the Padma-Sarovar*
- **Parallax configuration:**
  - Background **`countdown-sarovar-dusk.jpg`** (`data-depth="0.12"`, top/bottom CSS alpha masks fading seamlessly into `#F6ECDA` parchment).
  - **Quiet Band:** **`y 18–76%, x 16–84%`** — smooth warm honey-sandstone limewash wall (`#F4E6CC` → `#EAD5B2`), `> 11:1` contrast with `#2D1610` rosewood ink.
  - Foreground content (`data-depth="-0.04"`): `शुभ मुहूर्त की प्रतीक्षा` (`Tiro Devanagari Sanskrit`), 4 custom **`countdown-jharokha-plaque.webp`** unit frames (Days · Hours · Minutes · Seconds in `Playfair Display` + `Forum`), and a custom **stroke-drawn SVG *Saptapadi* Seven-Lotus Sacred Vow Rail** below the timer (`7` *padma* blooms drawing sequentially on scroll).
- **Particles:** `diya-mote` (`rise`, lower) + `akshat-spark` (`twinkle`, margins, `goldBright`).
- **Divider:** Custom SVG *Rajmahal Jali* cusped arch screen filigree (`rh-draw`).

#### Section 4: `celebrations` — *Mangalik Karyakram (The Five Royal Pavilions)*
- **Composition & Parallax:**
  - Dynamic event list (5 events in `sample.ts`, supports any N events; flexible CSS double-border *hashiya* cards with generous top/bottom padding so long titles/venues never collide with ornaments).
  - Top edge of each card: overhanging **`celebration-bandhanwar-toran.webp`** (`data-depth="-0.02"`).
  - Bottom corners of each card: mirrored **`celebration-kamal-corner.webp`**.
  - Crafted date badge: **`date-ashtadala-plaque.webp`** carrying day numeral & month caps.
  - **Keyword Event-Type Motif Matcher** (with graceful fallback to `motif-tilak.webp`):
    1. `ganesh|puja|tilak|roka|sagai|lagan` → **`motif-tilak.webp`** (*Purna Kalash & Tilak Thaal*)
    2. `haldi|mehendi|mehndi|ubtan|tel` → **`motif-haldi.webp`** (*Brass Haldi Urli & Mehendi Cones*)
    3. `sangeet|sandhya|garba|music|cocktail` → **`motif-sangeet.webp`** (*Royal Shehnai, Sitar & Ghungroo*)
    4. `vivah|baraat|varmala|jaimala|phera|muhurat|wedding` → **`motif-vivah.webp`** (*Agni Vedi & Varmala Garlands*)
    5. `ashirwad|reception|preetibhoj|dinner|blessing` → **`motif-ashirwad.webp`** (*Panchamukhi Diya, Hamsa Pair & Gulabdani*)
  - Preserves core Google/Apple Maps links and Calendar / `.ics` download inside the calm parchment card interior.
- **Particles:** `gainda-petal` (`fall`, margins) + `diya-mote` (`twinkle`, upper).
- **Divider:** Custom SVG *Bandhanwar* mango-leaf & *ghanti* bell festoon (`rh-draw`).

#### Section 5: `rsvp` — *Swagatam (Royal Threshold Hospitality)*
- **Composition & Parallax:**
  - Header centerpiece: **`rsvp-swagatam-tableau.webp`** (`data-depth="-0.03"`) — brass lotus *urli*, silver *gulabdani*, *kumkum-haldi karanda*, and twin *deepstambhas*.
  - Form housed in an heirloom `#FBF4E6` *Chanderi* silk-parchment *Lagna Patrika* sheet with CSS *gota-patti* scalloped hairline border and corner lotus flourishes (zero glassmorphism, zero `backdrop-filter`), calm `#2D1610` inputs, guest stepper, dietary/message fields, and `#9E1B24` Kumkum Sindoor submit seal.
- **Particles:** `mogra-bud` (`float`, margins) + `padma-petal` (`drift`, upper).
- **Divider:** Custom SVG paired *Hamsa* swan & *padma* lotus crest rule (`rh-draw`).

#### Section 6: `closing` — *Ashirwad Over the Starlit Padma-Sarovar* (True 2-Plane Horizon-Safe Finale)
- **Parallax configuration:** `data-depth-origin="center"`, `data-depth-clamp="480"`, top edge soft-masked into the RSVP parchment ground.
- **Planes (back to front):**
  1. **`closing-far-sky-kund.jpg`** (`z-index: 0`, `data-depth="0.20"`, opaque):
     - **`y 14–58%, x 14–86%` (QUIET SKY BAND):** Expansive, serene *godhuli* amber-cream twilight sky (`#F2CF92` → `#FAF0DC` → `#EFC282`), completely clear of buildings, birds, or clouds.
     - `y 60–94%`: Glowing *Padma-Sarovar* bronze-rosewood dusk water covered in dozens of drifting lit earthen *deepdaan* lamps and pink lotuses, flanked by illuminated *jal-chhatri* domes on the far banks.
  2. **`closing-near-jharokha.webp`** (`z-index: 1`, `data-depth="0.04"`, transparent WebP):
     - `y 0–13%`: Carved sandstone *Rajmahal jharokha* cusped arch soffit draped in sindoor-crimson *Banarasi kinkhwab* silk and cascading ivory *mogra* *ladis*.
     - `x 0–15%` & `x 85–100%`: Fluted sandstone pillars framing the central opening (`x 16–84%, y 14–81%` 100% transparent).
     - `y 82–100%`: Carved double-lotus sandstone window sill lined with five glowing brass *panchamukhi diyas*, crimson rose petals, and paired brass *Hamsa* finials at the corners — overlapping `closing-far-sky-kund.jpg`'s lower water edge so differential parallax never exposes a seam!
  3. **Protected Typography Plane (`z-index: 3`, `data-depth="-0.02"`, seated inside `y 18–55%` quiet sky band):**
     - Uncropped *Ashirwad* Sanskrit benediction *above* human names: `मंगलं भगवान् विष्णुः मंगलं गरुडध्वजः ।` / `मंगलं पुण्डरीकाक्षो मंगलायतनो हरिः ॥` (`Tiro Devanagari Sanskrit`, `#8A5E1A` / `#9E1B24`).
     - Drawn SVG lotus filigree rule (`rh-draw`).
     - English blessing (`Words` reveal in `Crimson Pro` italic, `#4E261C`), `दर्शनाभिलाषी` elders' sign-off, Couple Names (`Playfair Display`, `#2D1610`), and Wedding Date (`Forum`).

---

## 4. Master Asset Manifest (20 Generated Files Across 16 Slots)

All assets live in `src/experimental-template/royal-hindu/assets/generated/`.
- **Opaque 9:16 plates (3 files):** Generated at `9:16`, exported as progressive JPG (`1080×1920`, quality `82`, target `180–380 KB`, hard cap `≤ 400 KB`).
- **Transparent cut-out plates & ornaments (17 files):** Generated on flat `#0057FF` chroma-blue, processed via `python3 src/experimental-template/workflow/tools/key.py <in> <out.webp> --width <W> --spill blue`, verified halo-free on `#F6ECDA` and `#2D1610`, target `35–240 KB` (hard cap `≤ 650 KB` per `audit.sh`).

| # | Filename | Section & Parallax Plane | Aspect / Export px | Alpha |
|---|---|---|---|---|
| 1 | `opening-far-sarovar.jpg` | `opening` Plane 1 (`data-depth="0.38"`) + `config.opening` media | 9:16 · `1080×1920` | Opaque JPG |
| 2 | `opening-mid-mandapa.webp` | `opening` Plane 2 (`data-depth="0.22"`, `y 0–47%` clear) | 9:16 · `1080×1920` | `#0057FF` → WebP |
| 3 | `opening-near-torana.webp` | `opening` Plane 3 (`data-depth="0.06"`, frame + threshold) | 9:16 · `1080×1920` | `#0057FF` → WebP |
| 4 | `couple-kinkhwab-valance.webp` | `couple` top-edge Banarasi valance (`data-depth="-0.04"`) | ~3:1 · `1200×420` | `#0057FF` → WebP |
| 5 | `family-kalash-crest.webp` | `couple` family card top crest (`data-depth="-0.02"`) | ~1.9:1 · `720×380` | `#0057FF` → WebP |
| 6 | `family-padma-corner.webp` | `couple` family card L-corner (mirrored ×4) | 1:1 · `400×400` | `#0057FF` → WebP |
| 7 | `couple-gathbandhan-knot.webp` | `couple` sacred knot & Varmala connector (`data-depth="-0.05"`) | ~2.5:1 · `760×300` | `#0057FF` → WebP |
| 8 | `countdown-sarovar-dusk.jpg` | `countdown` background scene (`data-depth="0.12"`) | 9:16 · `1080×1920` | Opaque JPG |
| 9 | `countdown-jharokha-plaque.webp` | `countdown` unit arch plaque ×4 (`data-depth="-0.04"`) | ~3:4 · `260×340` | `#0057FF` → WebP |
| 10 | `celebration-bandhanwar-toran.webp` | `celebrations` event card overhanging top toran | ~3.4:1 · `960×280` | `#0057FF` → WebP |
| 11 | `celebration-kamal-corner.webp` | `celebrations` event card bottom-left corner (mirrored ×2) | 1:1 · `340×340` | `#0057FF` → WebP |
| 12 | `date-ashtadala-plaque.webp` | `celebrations` eight-petal lotus date medallion | 1:1 · `260×260` | `#0057FF` → WebP |
| 13 | `motif-tilak.webp` | `celebrations` Event 1: Ganesh Puja & Tilak | 6:5 · `360×300` | `#0057FF` → WebP |
| 14 | `motif-haldi.webp` | `celebrations` Event 2: Haldi & Mehendi | 6:5 · `360×300` | `#0057FF` → WebP |
| 15 | `motif-sangeet.webp` | `celebrations` Event 3: Sangeet Sandhya | 6:5 · `360×300` | `#0057FF` → WebP |
| 16 | `motif-vivah.webp` | `celebrations` Event 4: Baraat, Varmala & Vivah | 6:5 · `360×300` | `#0057FF` → WebP |
| 17 | `motif-ashirwad.webp` | `celebrations` Event 5: Ashirwad & Royal Reception | 6:5 · `360×300` | `#0057FF` → WebP |
| 18 | `rsvp-swagatam-tableau.webp` | `rsvp` header Swagatam vessels tableau (`data-depth="-0.03"`) | 3:2 · `900×600` | `#0057FF` → WebP |
| 19 | `closing-far-sky-kund.jpg` | `closing` Plane 1 far sky & sarovar (`data-depth="0.20"`) | 9:16 · `1080×1920` | Opaque JPG |
| 20 | `closing-near-jharokha.webp` | `closing` Plane 2 near arch & diya sill (`data-depth="0.04"`) | 9:16 · `1080×1920` | `#0057FF` → WebP |

---

## 5. Ready-to-Use Cursor `GenerateImage` Prompts

Append **STYLE** (§2.3) to every prompt, plus **KEY** (§2.4) to assets `#2–#7`, `#9–#18`, and `#20`.

### 1. `opening-far-sarovar.jpg` (Opaque 9:16 — Far Horizon & Lotus Sarovar)
> Vertical 9:16 painted distant vista of a royal Indian palace lotus lake (Padma-Sarovar) at Godhuli sunset twilight. From 0% to 46% of the image height, paint a vast, serene, completely unobstructed luminous golden-apricot to pale champagne-cream twilight sky (#EAA05A at top blending smoothly into pale #FBF0D9 across the middle 15%–42% band and warm kesariya peach #F4CF96 near the horizon), with zero clouds with hard edges, zero birds, zero sun disc, and zero buildings in the upper half. Along the low horizon at 48%–62% height, across the far banks toward the left and right thirds, show warm honey-sandstone palace ghat terraces and two delicate octagonal Rajput chhatri pavilions crowned with ribbed stone amalakas and golden kalasha finials glowing softly in dusk light. From 56% to 100% height, fill the foreground with tranquil dark bronze-amber and rosewood-copper water (#7A3824 to #B86B35, strictly zero blue) reflecting warm golden diya light and dotted with blooming pink and ivory sacred padma lotuses and flat olive-green lotus pads. Symmetrical, serene atmospheric perspective. + STYLE

### 2. `opening-mid-mandapa.webp` (Transparent 9:16 Cut-Out — Sacred Vivah Mandapa Midground)
> Vertical 9:16 architectural cut-out of a grand royal Hindu four-pillared sandstone Vivah Mandapa pavilion positioned purely in the lower half of the canvas (occupying 48% to 92% of the image height, while the entire upper 0% to 47% of the canvas is completely empty solid #0057FF blue). The octagonal ceremonial pavilion rises from a carved double-lotus sandstone plinth (padma-pitha) and three wide stepped sandstone ghat stairs lined with small lit brass diyas. Four fluted honey-and-terracotta sandstone stambha pillars with overflowing ghata-pallava vase capitals support a traditional stepped sandstone dome crowned with an amalaka and gold kalasha finial, draped beneath the eaves with sindoor-crimson Banarasi gold-brocade valances and delicate ivory mogra jasmine strings; at the centre of the pavilion sits a small serene golden sacred vedi lamp glow. Symmetrical front elevation, centred within the middle 65% of canvas width. + STYLE + KEY

### 3. `opening-near-torana.webp` (Transparent 9:16 Frame Cut-Out — Foreground Rajmahal Torana & Threshold)
> Vertical 9:16 architectural foreground portal frame cut-out on solid #0057FF blue, with a large completely open pure #0057FF blue central window spanning 18%–82% width and 13%–88% height. Along the top 0%–12% height, a richly carved Dholpur red-amber and Jaisalmer honey sandstone Hindu makara-torana multi-cusped gateway arch spans between two side columns, festooned with a lush bandhanwar of glossy olive-viridian mango leaves, golden marigolds, crimson roses, and five small hanging cast-brass temple ghanti bells on short chains (rising highest at dead centre). Down the left and right sides (slightly inset from the outer edges, occupying 10%–22% and 78%–90% width), carved fluted sandstone stambha columns rise from lotus plinths, flanked at their base (70%–89% height) by a lit tiered brass deepstambha oil-lamp stand and an auspicious burnished-brass Purna Kalash water pot topped with five mango leaves and a turmeric-anointed coconut on each side. Across the bottom 88%–100% height spans a smooth, calm, pale honey-sandstone threshold slab (#EAD6B3) with a subtle carved lotus-petal lip and a few crimson rose petals only at the far left and right corners, leaving the middle 50% of the slab completely plain and smooth. + STYLE + KEY

### 4. `couple-kinkhwab-valance.webp` (Transparent Wide ~3:1 — Couple Top Valance)
> Wide symmetrical horizontal royal canopy valance hanging from a slim chased antique-brass rod: a luxurious sindoor-crimson Banarasi kinkhwab silk brocade textile woven densely with burnished gold kalabattu lotus and ashrafi coin motifs, draped in three graceful shallow scallops edged with pointed gold gota-patti trim and tiny ivory seed-pearl loops. Tracing the scallops is a neat garland of ivory mogra jasmine buds, pink padma lotus buds, and golden marigolds. At the far left and far right ends only, ornate hanging brass ghanti bells and crimson-gold zardozi silk tassels drop about twice as deep as the shallow centre swag (centre drop stays within the top 28% of canvas height). Front view, flat horizontal top edge. + STYLE + KEY

### 5. `family-kalash-crest.webp` (Transparent ~1.9:1 — Family Card Top-Edge Crest)
> Symmetrical royal Hindu lineage crest with a perfectly flat horizontal bottom edge designed to sit atop a card border: at the centre, a carved honey-sandstone cusped miniature arch framing an auspicious burnished-brass Purna Kalash vessel tied at the neck with red-and-gold mauli thread and crowned with five glossy olive-viridian mango leaves and a whole husked coconut marked with a tiny vermilion tilak dot; flanking the arch on left and right are a pair of graceful facing pearl-ivory and champagne-gold Hamsa celestial swans each holding a tiny pearl drop in its beak, with horizontal sprays of pink padma lotus blooms, buds, and golden gota leaves tapering outward along the flat sandstone base. Zero blue. + STYLE + KEY

### 6. `family-padma-corner.webp` (Transparent 1:1 — Family Card Top-Left Corner)
> L-shaped ornamental corner piece for the top-left corner of an invitation card: anchored at the top-left vertex by an heirloom gold kundan-meenakari eight-petalled lotus medallion set with uncut polki ivory stones, ruby-crimson enamel, and warm olive-emerald enamel; extending horizontally to the right along the top arm and vertically downward along the left arm are tapering sprays of blooming pink padma lotuses, ivory mogra jasmine buds, olive-viridian mango leaves, and delicate twisted gold zardozi cord ending in fine tips, with a small pearl-and-crimson-silk tassel hanging along the left edge. The entire lower-right inner quadrant (x > 30%, y > 30%) is pure empty #0057FF blue. + STYLE + KEY

### 7. `couple-gathbandhan-knot.webp` (Transparent ~2.5:1 — Sacred Gathbandhan & Varmala Connector)
> Symmetrical horizontal Hindu wedding Gathbandhan and Varmala emblem: at dead centre, a dignified ceremonial silk knot tying the corner of a champagne-ivory and burnished-gold zari silk groom's uttariya stole extending gracefully to the left with the corner of a rich sindoor-crimson Banarasi gold-dot silk bridal chunri with gota-patti border extending gracefully to the right; cradling the sacred knot from below in a gentle upward-curving arc is a lush royal Varmala garland braided from velvety crimson desi roses, pink lotus buds, and ivory mogra jasmine strands. No hands, no people, symmetrical front view. + STYLE + KEY

### 8. `countdown-sarovar-dusk.jpg` (Opaque 9:16 — Countdown Courtyard Wall & Sarovar Alcove)
> Vertical 9:16 painted architectural interior of a serene royal sandstone palace courtyard veranda at Godhuli dusk. Framing only the far left and far right outer 16% of the width are fluted honey-and-terracotta sandstone stambha pillars with ghata-pallava capitals and carved bracket eaves across the top 12% hung with a delicate mango-leaf and marigold string. Along the bottom 78%–100% height sits a low carved sandstone lotus-jali parapet lined with glowing brass panchamukhi diyas and brass urlis filled with floating pink lotuses. The entire central area from 18% to 76% height and 16% to 84% width is one large, calm, smooth, completely plain warm honey-cream sandstone limewash courtyard wall (#F4E6CC to #EAD5B2) bathed in gentle warm lamplight with fine paper tooth and zero niches, zero carvings, zero windows, and zero objects so typography and plaques sit with effortless clarity. + STYLE

### 9. `countdown-jharokha-plaque.webp` (Transparent 3:4 — Countdown Unit Plaque)
> Single upright carved Jaisalmer honey-sandstone miniature jharokha cusped-arch plaque: crowned at the apex with a small traditional ribbed sandstone amalaka and burnished-gold kalasha finial, framed by slender faceted miniature side pilasters on a double-lotus padma-pitha base sill, with a crisp thin burnished-gold gota inner rim; the entire central interior panel (at least 72% of the plaque area) is a perfectly flat, smooth, plain warm champagne-ivory surface (#FBF4E6) with zero carving, zero pattern, and zero text. Symmetrical front elevation. + STYLE + KEY

### 10. `celebration-bandhanwar-toran.webp` (Transparent ~3.4:1 — Celebrations Card Top Toran)
> Symmetrical horizontal Indian royal palace bandhanwar doorway garland hanging from a slim antique-brass rod: a continuous upper frieze of pointed glossy olive-viridian mango leaves (amrapallava) alternating with golden-saffron marigolds and velvety crimson desi roses; suspended below it are nine evenly spaced short vertical floral strings (phoolon ki ladi) of ivory mogra jasmine buds and marigolds, each terminating in a tiny cast-brass temple bell (ghanti), with the central strings shortest and the outer left and right ends finishing in slightly longer crimson-silk and gold-zari tassels. Front view. + STYLE + KEY

### 11. `celebration-kamal-corner.webp` (Transparent 1:1 — Celebrations Card Bottom-Left Corner)
> Delicate L-shaped floral corner ornament for the bottom-left corner of a card: a rich cluster of one open sacred pink padma lotus bloom, two crimson desi roses, and golden marigold buds tied at the corner with a crisp folded metallic-gold gota-patti ribbon bow, with slender ivory mogra jasmine buds and warm olive-viridian leaves tapering upward along the left edge and rightward along the bottom edge. The upper-right interior (x > 32%, y < 68%) is completely empty #0057FF blue. + STYLE + KEY

### 12. `date-ashtadala-plaque.webp` (Transparent 1:1 — Celebrations Eight-Petal Lotus Date Plaque)
> Symmetrical octagonal-round Hindu Ashtadala Kamal (eight-petalled lotus) medallion date plaque: an outer sculptural ring of eight carved warm terracotta-and-honey sandstone lotus petals edged in burnished gold leaf and tiny ivory pearl beading, surrounding a large, perfectly smooth, flat, plain champagne-ivory circular centre (#FBF4E6) occupying at least 64% of the width with zero pattern or text inside. Front view. + STYLE + KEY

### 13. `motif-tilak.webp` (Transparent 6:5 — Event 1: Ganesh Puja & Tilak)
> Dignified Hindu wedding ritual still life at three-quarter front angle: a burnished antique-brass Purna Kalash water pot tied with sacred red-and-yellow mauli thread, crowned with five fresh olive-viridian mango leaves and a whole husked coconut dabbed with haldi and kumkum, resting beside a chased brass ritual thaal holding two small brass katori bowls of crimson kumkum and golden haldi powder, whole unbroken yellow-tinted akshat rice grains, a lit single brass diya, and three crimson rose petals. Zero blue. + STYLE + KEY

### 14. `motif-haldi.webp` (Transparent 6:5 — Event 2: Haldi & Mehendi)
> Auspicious Haldi and Mehendi ceremony still life at three-quarter front angle: a wide hammered antique-brass urli bowl heaped with smooth golden-yellow haldi turmeric paste, whole turmeric roots, and fresh saffron-gold marigold blossoms with a carved sandalwood spoon, set on a folded sindoor-crimson gold-brocade silk cloth beside a small silver rosewater katori and two rolled gold-foil henna cones. Zero blue. + STYLE + KEY

### 15. `motif-sangeet.webp` (Transparent 6:5 — Event 3: Sangeet Sandhya)
> Royal Indian classical Sangeet musical still life at three-quarter front angle: a pair of auspicious carved dark rosewood-and-burnished-brass Shehnai reed instruments tied with a crimson silk tassel, resting gracefully beside the decorated gourd resonator of a classical Sitar with gold floral inlay and a coiled crimson velvet cord of polished brass ghungroo ankle bells, surrounded by a few pink lotus and marigold blooms. Zero blue. + STYLE + KEY

### 16. `motif-vivah.webp` (Transparent 6:5 — Event 4: Baraat, Varmala & Shubh Muhurat Vivah)
> Sacred Hindu Shubh Vivah ceremonial still life at three-quarter front angle: a stepped square hammered-copper and sandstone Agni Vedi havan altar cradling a calm, serene, luminous golden-amber sacred flame over neat samidha wood sticks, encircled in the foreground by a lush pair of intertwined royal Varmala wedding garlands braided from crimson desi roses, pink padma lotus buds, ivory mogra jasmine, and gold zari cord. Dignified, serene, zero smoke, zero blue. + STYLE + KEY

### 17. `motif-ashirwad.webp` (Transparent 6:5 — Event 5: Ashirwad & Royal Reception)
> Royal Hindu Ashirwad and reception blessing still life at three-quarter front angle: a tall chased-brass Panchamukhi Diya (five-wicked oil lamp) with five steady warm golden flames standing at the centre of a lotus-engraved brass platter, flanked symmetrically by a pair of graceful small ivory-and-burnished-gold Hamsa swan figurines and a slender long-necked chased silver gulabdani rosewater sprinkler with scattered pink lotus petals. Zero blue. + STYLE + KEY

### 18. `rsvp-swagatam-tableau.webp` (Transparent 3:2 — RSVP Swagatam Welcome Tableau)
> Strictly symmetrical Indian royal palace Atithi Swagatam guest-welcome still life arranged on a low carved honey-sandstone and brass-inlaid chowki pedestal across the lower middle (leaving the bottom 14% of the canvas empty #0057FF blue): at dead centre, a wide hammered-brass urli filled with warm amber water, floating pink padma lotuses, and crimson rose petals; on the left of the chowki, a slender long-necked chased silver gulabdani rosewater sprinkler; on the right, an ornate twin-lotus brass kumkum-haldi karanda casket beside two glossy green paan betel leaves holding a whole supari nut; flanking the far left and far right ends stand two tall lit brass deepstambha oil lamps connected overhead by a gentle shallow swag of ivory mogra jasmine and golden marigolds. Front view, zero blue in subject. + STYLE + KEY

### 19. `closing-far-sky-kund.jpg` (Opaque 9:16 — Closing Plane 1: Twilight Sky & Deepdaan Sarovar)
> Vertical 9:16 painted twilight vista over a royal palace Padma-Sarovar lotus lake at late Godhuli dusk. From 0% to 58% of the image height, paint a vast, tranquil, completely unobstructed luminous golden-amber to warm cream-champagne evening sky (#E89E54 at the very top softening into calm pale #FAF0DC across the entire 16%–56% height band), completely clear of clouds, birds, stars, or architecture so sacred Sanskrit and English blessings sit on pure luminous sky. Below 60% height, show the peaceful bronze-copper and deep rosewood-amber water of the palace lotus kund dotted with dozens of tiny glowing floating earthen deepdaan oil lamps and pink lotuses, with distant softly lit sandstone jal-chhatri domes along the far left and right shoreline at 58%–66% height. Symmetrical, deeply peaceful, strictly zero blue. + STYLE

### 20. `closing-near-jharokha.webp` (Transparent 9:16 Frame Cut-Out — Closing Plane 2: Palace Jharokha & Diya Sill)
> Vertical 9:16 royal sandstone palace jharokha window frame cut-out seen from inside looking out, on solid #0057FF blue, with a huge completely open pure #0057FF blue central archway spanning 16%–84% width and 13%–82% height. Across the top 0%–13% height spans a carved Jaisalmer honey-sandstone multi-cusped arch draped with sindoor-crimson Banarasi gold-zari silk swags and delicate hanging strings of ivory mogra jasmine buds. Down the left and right edges (inset within 8%–18% and 82%–92% width) stand carved fluted sandstone stambha jambs. Across the entire bottom 82%–100% height spans a solid carved double-lotus sandstone window sill (padma-pitha ledge) lined symmetrically with five lit brass panchamukhi diyas casting warm golden glow, scattered crimson rose and pink lotus petals, and a pair of small antique-brass Hamsa swan finials facing inward at the left and right ends of the sill. Zero blue in the subject. + STYLE + KEY

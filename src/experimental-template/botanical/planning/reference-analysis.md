# `botanical` — Reference Deconstruction, Quiet-Band Geometry & 14-Asset Generation Spec

- **Template**: `botanical` · **Route**: `/experimental/botanical` · **Prefix**: `bt` · **Component**: `Botanical`
- **Aesthetic & Cultural World**: **Sunlit English-Garden Conservatory & Tactile Cotton-Rag Nikah Stationery** — mould-made ivory deckle-edged cotton paper, sheer silk organza ribbon, embossed antique-gold botanical leaf wax seals, airy sprays of white *gypsophila paniculata* (*baby's breath*) and warm olive/sage sprigs, raw washed sage-linen folds, and dappled morning sunlight across Venetian sage-olive limewash plaster.
- **User Media Directive**: **"No media"** — zero user-supplied couple photographs or video slots anywhere in the invitation. Opening runs in `_golden` image mode (`type: 'image'`) over our custom-painted `opening-botanical-plate.jpg`, and all 6 sections rely exclusively on bespoke botanical watercolor-and-gouache plates, chroma-keyed craft ornaments, and crisp hand-crafted SVGs.
- **Strict Guardrails**:
  1. **Islamic aniconism**: Zero human figures, faces, hands, silhouettes, animals, birds, butterflies, or insects in any generated raster or vector SVG asset.
  2. **Sacred Arabic text**: Rendered exclusively as live Unicode (`Amiri` / `Scheherazade New`, `dir="rtl" lang="ar"`) — never baked into raster prompts (replacing the reference's rasterized `bismillah.webp` with crisp live calligraphic Unicode), never letter-split or tracking-distorted.
  3. **Zero external asset copying & zero glassmorphism**: Zero files copied from `/tmp/botanical-ref/`. Zero CSS `backdrop-filter` and **zero occurrences of the words `glass` or `backdrop-filter`** anywhere in `sections/**/*.tsx` or `sections/**/*.css` (strictly enforced by `workflow/tools/audit.sh` line 59).

---

## 1. Reference Deconstruction (What We SEE vs. How We Adapt)

### 1.1 Overall Design Identity (Seen in Reference)
Inspected from `page.html`, `Botanical.css`, `Botanical.js`, and the five reference captures (`share.jpg`, `opening.jpg`, `hero-end.jpg`, `verse.jpg`, `footer.jpg`):
- **Identity**: A hushed, natural British-Muslim Nikah stationery suite (*Hafsa Hoque & Farhan Khan*, set in Cambridge, England, supporting 1–3 events: *Mehendi*, *Nikkah*, *Wedding Reception*) that pairs heirloom ivory cotton-envelope flat-lay tactile warmth with sunlit sage-olive plaster pauses.
- **Visual Rhythm**: Alternates between airy warm-alabaster paper sections (`--bt-paper: #f1ebe4`) carrying classical centered serif/script typography and two full-bleed mottled sage-olive wash moments (`verse.jpg` and `footer.jpg`) set in pale cream type (`--bt-cream: #f8f8f2`).

### 1.2 Exact Palette Tokens Extracted from `Botanical.css` & `page.html`

#### A. Raw Reference CSS Tokens (What We SEE)
| Reference Token / Selector | Extracted Hex / Value | Role in Reference (`Botanical.css` / `Botanical.js`) | Measured Contrast Issue? |
|---|---|---|---|
| `--bt-paper` | `#f1ebe4` | Primary warm oat-alabaster paper ground | Clean ground (`L* ≈ 93.5`) |
| `--bt-light` | `#f4efe6` | Text inside `.bt-pill` buttons | `7.1 : 1` on `#535c41` (passes AA) |
| `--bt-cream` | `#f8f8f2` | Light text on `verse.webp` & `footer.webp` (with `text-shadow: 0 1px 2px rgb(52 50 34 / .5)`) | **FAILS WCAG (`1.35 : 1`–`2.4 : 1`)** over bright `#E2DEC9` sun-dappled patches in `verse.jpg` / `footer.jpg` |
| `--bt-hero` | `#463626` | Deep espresso-walnut ink on Hero reveal (`hero-end`) | Strong (`10.2 : 1` on `#f1ebe4`) |
| `--bt-ink` | `#5d4833` | Primary roast-umber body & cover text | `7.3 : 1` on `#f1ebe4` (passes AAA normal) |
| `--bt-note` | `#5f5034` | Guest & accommodation note copy | `6.7 : 1` on `#f1ebe4` (passes AA) |
| `--bt-brown` | `#574e42` | Full couple names (`De`), Venue & Programme copy | `6.9 : 1` on `#f1ebe4` (passes AA) |
| `--bt-olive` | `#524d2b` | Dark olive display ink in RSVP (`Kindly Respond`) | `7.2 : 1` on `#f1ebe4` (passes AAA) |
| `--bt-gold` | `#736246` | Countdown unit labels, Event Details copy | **`4.9 : 1`** on `#f1ebe4` (borderline on small tracked caps) |
| `--bt-head` | `#857048` | Section `h2` headings & `120.6` countdown numerals | **`3.9 : 1`** on `#f1ebe4` (fails AA for small text) |
| `--bt-green` | `#535c41` | `.bt-pill` sage button surface (`RSVP here`, `Google Maps`) | `7.1 : 1` against `#f4efe6` |
| `.bt-pill-gold` | `#785c32` | Multi-event `Add to calendar` pill surface | `5.8 : 1` against `#f4efe6` |
| `.bt-rule` / `.bt-trail` | `#b89958` | `1px` antique brass-gold horizontal rules & programme vertical trail | Decorative hairline |
| `.bt-rule-soft` | `#a8957a` | Guest-section horizontal divider rule | Decorative hairline |
| `.bt-joiner-rule` | `#454411` | Olive-bronze gradient rule flanking `"with"` joiner | Decorative hairline |
| `.bt-map` | `#f6f1ea` + `rgba(168,135,79,0.8)` | Framed venue card surface + inner `.65px` brass border | Card surface |
| `.bt-spill` | `rgb(255 226 168)` → `rgb(232 196 130)` | Screen-blended warm wax-seal radial glow (`x: 49.8%, y: 55.7%`) | Ambient highlight |
| `dress_swatches` (`page.html`) | `#667538`, `#f2efeb`, `#c1a37f`, `#cbc7b7` | 4-swatch guest dress palette: moss olive, chalk ivory, champagne taupe, stone sage | Swatch chips |

#### B. Adapted High-Contrast WCAG AA/AAA `--bt-*` Token System (For Our `_golden` Build)
To preserve the exact warm oat-paper, roast-walnut, antique-brass, and olive-sage soul of the reference while eliminating low-contrast gold headings and sun-dapple legibility failures without heavy scrims:

| New `--bt-*` Token | Hex | Role in `/experimental/botanical` | Contrast Verification |
|---|---|---|---|
| `--bt-bg-paper` | `#F3EDE4` | Primary hand-moulded cotton-rag paper surface (`couple`, `celebrations`, `rsvp`) | Base light canvas |
| `--bt-bg-card` | `#FAF6EF` | Elevated deckle-edged stationery card face (`Family`, `Event`, `RSVP`, `Plaque`) | Subtle lift above `#F3EDE4` |
| `--bt-bg-vellum` | `#EFE7DA` | Inset warm pressed-herbarium recess / secondary surface | Soft tonal depth |
| `--bt-bg-sanctuary` | `#363F28` | Deep Venetian olive-cypress limewash quiet-band ground (`closing` centre) | Pairs with `--bt-cream` at **`10.4 : 1`** |
| `--bt-hero` | `#3A2B1D` | Primary display ink (Couple names, Hero script, Numerals) | **`12.1 : 1`** on `#FAF6EF` / **`11.2 : 1`** on `#F3EDE4` |
| `--bt-ink` | `#4E3B29` | Body prose, parent lineage, event venues & addresses | **`8.9 : 1`** on `#FAF6EF` (AAA) |
| `--bt-olive` | `#3E4624` | Sacred Arabic (*Bismillah*, *In Sha' Allah*) & botanical subheadings | **`8.6 : 1`** on `#FAF6EF` (AAA) |
| `--bt-head` | `#635032` | Deepened burnished bronze-umbrage section headings & labels (replaces `#857048`) | **`6.6 : 1`** on `#F3EDE4` / **`7.1 : 1`** on `#FAF6EF` (AA+) |
| `--bt-gold` | `#6B5636` | Tracked uppercase metadata, dates, countdown unit captions (replaces `#736246`) | **`6.1 : 1`** on `#FAF6EF` (AA+) |
| `--bt-gold-rule` | `#B89958` | Hairline botanical rules, wax-seal rim highlights, SVG dividers (non-text) | Decorative |
| `--bt-gold-bright` | `#D8BE82` | Ambient pollen/gold-leaf particle glint & dark-band SVG divider stroke | **`6.8 : 1`** on `#363F28` |
| `--bt-green-pill` | `#4B5538` | Primary sage-olive button fill (`RSVP`, `Directions`) | **`7.9 : 1`** with `#FAF7F0` label |
| `--bt-cream` | `#FAF7F0` | Luminous warm chalk-ivory ink on `closing` deep olive sanctuary & pill buttons | **`10.4 : 1`** on `#363F28` (AAA) |
| `--bt-border` | `rgba(184, 153, 88, 0.38)` | Crisp letterpress card hairline border | Tactile stationery edge |

---

### 1.3 Typography Stack Extracted from Reference & Adapted for `_golden`

| Role | Reference Stack (`Botanical.css` / `Botanical.js`) | Exact Reference Metrics Seen | `_golden` Adaptation (`botanical`) |
|---|---|---|---|
| **Display & Classical Caps** | `.bt-serif`: `'Cormorant Garamond', Georgia, serif` | Uppercase tracked lines (`0.16em`–`0.40em`), `"THE WEDDING OF"`, date `26 \| 12 \| 27`, `.bt-oval` monogram initials (`83` / `80` units) | `--bt-font-display`: `'Cormorant Garamond', Georgia, serif` (`500`–`600`) for eyebrows, formal titles, monogram initials, tracked dates |
| **Editorial Serif & Headings** | `.bt-bask`: `'Libre Baskerville', Georgia, serif` | Section `h2` (`size: 66, lh: 80, track: 0.11em` uppercase), event body, italic Quran translation (`size: 46, lh: 70`), pill buttons (`track: 0.20em`) | `--bt-font-body`: `'Libre Baskerville', Georgia, serif` (`400`, `400i`, `700`) for section titles, invitations prose, event copy, italic translations, buttons |
| **Calligraphic Script** | `.bt-script`: `'Imperial Script', 'Pinyon Script', cursive` (`400`) | Couple first names (`Hafsa & Farhan`, `0.1156 * --iw` on hero), `"You in Pairs"` cover verse line 2, `"with"` joiner, `"Kindly"` in RSVP, `"&"` in oval crest | `--bt-font-script`: `'Imperial Script', 'Pinyon Script', cursive` (`400`) with `.bt-room` (`padding-inline: 0.18em`) so calligraphic swashes never clip |
| **Countdown Numerals** | `.bt-figures`: `'Tinos', 'Times New Roman', serif` (`lining-nums`, `tabular-nums`) | `size: 120.6, lh: 130` with `:` separators | `'Cormorant Garamond'` or `'Tinos'` with `font-variant-numeric: lining-nums tabular-nums` inside the 4 custom `countdown-vellum-plaque.webp` plaques |
| **Sacred Arabic** | `bismillah.webp` (`599×94` raster) + `.font-arabic` live text (`إن شاء الله`, *Surah Ar-Rum 30:21*) | `dir="rtl" lang="ar"`, `ar: 53, arLh: 126` | `--bt-font-arabic`: `'Amiri', 'Scheherazade New', serif` (`dir="rtl" lang="ar"`) — **100% live Unicode** across *Bismillah*, *Ma Sha' Allah*, *In Sha' Allah*, and *Surah Ar-Rum 30:21* |

---

### 1.4 Material, Botanical & Lighting Grammar (Seen in Attached Images)

1. **`opening.jpg` & `share.jpg` (Overhead Sunlit Envelope Flat-Lay)**:
   - **What we SEE**: Centered ivory cotton envelope (`x: 11%–89%`, `y: 29%–81%`) resting flat on a warm cream stone/paper surface (`#EFEAE0`). Four triangular paper flaps converge at `(50%, 55.7%)`. A translucent cream **organza silk ribbon** (`~15%` height band) wraps horizontally behind a circular **antique-bronze/gold wax seal** (`diameter ≈ 22%` of frame width) embossed with a vertical **7-leaf olive/botanical stem** inside a raised coin rim.
   - **Botanicals SEEN**: Delicate, airy panicles of tiny 5-petalled white ***gypsophila* (*baby's breath*)** (`#FAF8F2`) paired with slender lance-shaped **warm olive/bay-sage leaves** (`#4E5936`, `#657148`): top-left spray (`x: 0%–36%, y: 0%–29%`), mid-left spray (`x: 0%–33%, y: 44%–79%`), right-of-seal spray tucked diagonally upward-right (`x: 56%–93%, y: 39%–68%`), and soft out-of-focus foreground gypsophila clusters at bottom-left (`y: 78%–100%`).
   - **Textiles & Light SEEN**: Softly rumpled **sage-green washed linen** cloth corners at upper-right (`x: 76%–100%, y: 0%–16%`) and lower-right (`x: 60%–100%, y: 81%–100%`). Directional morning window sunlight enters from **upper-left (`~38°`)**, casting soft, warm oat-taupe shadows (`#D8CFC0`) to the lower-right.
2. **`hero-end.jpg` (Opened Envelope & Rising Stationery Card)**:
   - **What we SEE**: The ivory cotton envelope sits open along the lower frame (`y: 66%–100%`), its gold botanical leaf wax seal visible at bottom-centre (`x: 50%, y: 96.5%`), while a tall vertical translucent frosted card (`x: 6%–94%, y: 11.5%–93%`) rises from inside, flanked by gypsophila at upper-left and lower-right.
   - **How we ADAPT**: Because `audit.sh` forbids `glass` / `backdrop-filter` and frosted acrylic reads cold/synthetic in watercolor illustration, we reinterpret this rising card in `opening-botanical-plate.jpg` as an **opaque hand-moulded cream cotton-vellum stationery card (`#FAF6EF`)** emerging from an open ivory cotton envelope pocket at the bottom (`y: 72%–90%`) sealed with the antique-gold 7-leaf wax seal (`y: 75%–85%`) — delivering a crisp, high-contrast central quiet zone (`y: 18%–68%`) with zero transparency tricks!
3. **`verse.jpg` & `footer.jpg` (Dappled Sage-Olive Plaster Sanctuary)**:
   - **What we SEE**: Full-bleed organic mottled **sage-olive Venetian limewash / watercolor wash** (`#7B7F65`–`#94977E`) crossed diagonally from upper-left to lower-right by soft, out-of-focus golden-cream leaf-shadow bokeh (`#E5DFCC`).
   - **How we ADAPT**: We preserve this exact tranquil conservatory plaster mood in `countdown-sage-plaster.jpg` and `closing-olive-sanctuary.jpg`, but discipline the lighting so dappled foliage and bokeh frame the **outer perimeter (`x < 16%`, `x > 84%`, `y < 16%`, `y > 76%`)** while the central reading sanctuary maintains uniform luminance (`ΔL ≤ 4%`) for effortless WCAG AAA legibility.

---

### 1.5 Critical `_golden` Architecture & `audit.sh` Compliance Map

| `_golden` / `audit.sh` Rule | Mechanical Requirement | `botanical` Architectural Plan |
|---|---|---|
| **6 Mandatory Sections** | `opening`, `couple`, `countdown`, `celebrations`, `rsvp`, `closing` | Re-expresses the reference's 10 blocks cleanly into `_golden`'s 6-section flow: `opening` (Bismillah + Cover Verse + Couple + Date), `couple` (Bismillah translation + Parents/Host invitation + Bride & Groom Heritage Cards + `"with"` joiner), `countdown` (*In Sha' Allah* + 4 wax-sealed cotton plaques + calendar cue), `celebrations` (Dynamic event cards for *Mehendi / Nikkah / Walima Reception* with botanical motifs, wax date medallions & dress-code swatches note), `rsvp` (Open envelope still life + *"Kindly Respond"* stationery ledger), `closing` (*Surah Ar-Rum 30:21* live Arabic/English + *"May Allah bless our union"* + `.bt-oval` double-oval monogram crest + script names & date). |
| **Section Diff Floors** | `opening ≥ 100`, `couple ≥ 150`, `countdown ≥ 150`, `celebrations ≥ 150`, `rsvp ≥ 90`, `closing ≥ 90` lines vs `_golden` | Deep structural markup, bespoke botanical ornaments, live Arabic crests, `useDepthParallax` planes (`data-depth`), and custom stationery CSS well above every floor. |
| **5 Redrawn SVG Dividers** | `Divider.tsx` diff `≥ 14` lines in `opening`, `couple`, `countdown`, `celebrations`, `rsvp` | 5 distinct hand-crafted botanical SVGs (`pathLength="1"` stroke-draw): (1) Olive-sprig & wax-seal rule, (2) Twin gypsophila & ribbon-bow rule, (3) Pressed-leaf herbarium diamond rule, (4) Botanical laurel-arch rule, (5) Wax-seal & olive-branch rule. |
| **Custom Ambient Sprites** | `Sprites.tsx` `≥ 20` added lines; all 6 sections use non-golden `sprite` IDs | Add 4 botanical sprites: `gypsophila-floret` (5-petal white blossom), `olive-leaf` (slender warm sage leaf), `pressed-petal` (soft cream petal), `gold-pollen` (warm sunlit mote). Assign distinct combinations per section. |
| **Generated Assets** | `≥ 7` files in `assets/generated/`, all referenced in `sections/` or `config/`, each `≤ 650 KB` | **14 custom generated assets** (`3` opaque `1080×1920` JPGs `≤ 400 KB` + `11` chroma-keyed transparent WebPs `≤ 220 KB`), every single asset wired and visible. |
| **Forbidden Tokens** | Zero `glass` or `backdrop-filter` in `sections/**/*.{tsx,css}`; zero `Math.random()` | Use tactile cotton-rag paper, blind-debossed borders, and botanical watercolor washes. Never write the word `glass` (even in comments or variable names, e.g., use `vial` / `crystal` / `pane`) or `backdrop-filter`. Derive deterministic randomness from `ctx.seed`. |

---

## 2. Viewport Crop & Image-Aware Quiet-Band Math (`390×844` Mobile Frame)

### 2.1 Master `1080×1920` → `390×844` Crop & Parallax Bleed Geometry
- **Source aspect ratio**: `1080 × 1920` (`9 : 16 = 0.5625`).
- **Target mobile viewport**: `390 × 844` (`9 : 19.48 = 0.4621`).
- **`object-fit: cover` scaling**: Height fits `844 / 1920 = 0.43958×`, yielding rendered width `1080 × 0.43958 = 474.75 px`.
- **Horizontal crop**: `(474.75 - 390) / 2 = 42.38 px` clipped on left and right = **`8.93%` per side** (`96.4 px` on the `1080w` source canvas).
- **Ken Burns / Parallax bleed reserve**: Opening image mode gently scales `1.00 → 1.06` and depth-parallax scenes (`countdown`, `closing`) use `inset: -6% 0` (`height: 112%`), consuming up to `~3%` extra margin at extreme travel.
- **Universal Safe Framing Rule**:
  - **Outer cropped danger zone**: `x: 0%–9%` (`0–97 px`) and `x: 91%–100%` (`983–1080 px`) — non-essential linen/plaster bleed only.
  - **Visible botanical border zone**: `x: 9%–16%` (`97–173 px`) and `x: 84%–91%` (`907–983 px`) — gypsophila & olive side framing visible on `390×844`.
  - **Protected Central Quiet Band**: **`x: 16%–84%` (`173–907 px` on `1080w`, `318 px` wide on `390w`)** — 100% free of leaves, stems, ribbons, wax seals, or high-contrast shadow edges across each scene's designated vertical text band!

---

### 2.2 Scene 1 — Opening (`opening-botanical-plate.jpg`, Image Mode `type: 'image'`)

Because the user specified **"no media"**, Opening runs in `_golden`'s native image mode (`media: { type: 'image', src: openingBotanicalPlate }`, `gate: 'none'`), applying a whisper-slow `24s` gentle drift (`scale: 1.0 → 1.05` — capped tighter than `_golden`'s `1.10` so the wax seal and corner sprigs never intrude into the text band) before revealing the live calligraphic stack.

| Band | Viewport `y` (`1920h` px) | Painted Artwork in `opening-botanical-plate.jpg` | Live DOM Overlay (`x: 16%–84%`) |
|---|---|---|---|
| **A. Top Linen & Gypsophila Crown** | `0%–17%` (`0–326 px`) | Warm alabaster limestone table (`#EFE9DE`); folded **sage washed-linen cloth** across upper-right (`x: 68%–100%, y: 0%–14%`); airy **white gypsophila & warm olive-leaf spray** curving across upper-left (`x: 0%–42%, y: 0%–16%`). Top deckled edge of the cream cotton card begins cleanly at `y = 15%`. | **None** |
| **B. Central Cotton-Vellum Quiet Band** | **`18%–68%`** (`346–1306 px`) across **`x: 16%–84%`** (`173–907 px`) | **Unbroken, serene hand-moulded cream cotton-rag stationery card face (`#FAF6EF` → `#F4EDE2`, luminance variance `ΔL ≤ 3%`)** framed at `x ≈ 13%` and `x ≈ 87%` by a faint debossed blind-letterpress inner line and delicate outer side sprigs (`x < 14%`, `x > 86%`). **Zero stems, zero petals, zero ribbons, zero hard shadows inside `x: 16%–84%, y: 18%–68%`.** | **YES** (`#3A2B1D` / `#3E4624` ink, **`11.8 : 1`** contrast):<br>• `y: 20%–25%`: Live Arabic *Bismillah* (`بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ`)<br>• `y: 27%–35%`: Cover verse (*"AND WE CREATED"* caps + *"You in Pairs"* script + *Surah An-Naba 78:8*)<br>• `y: 38%–56%`: `"THE WEDDING OF"` + Couple Names in `Imperial Script` (`Hafsa & Farhan`)<br>• `y: 58%–61%`: Drawn-on botanical olive SVG divider<br>• `y: 63%–67%`: Lining-numeral date (`26 · 12 · 2027`) |
| **C. Envelope Pocket, Ribbon & Wax Seal Apron** | `69%–87%` (`1325–1670 px`) | Crisp folded **ivory cotton envelope V-pocket** (`y: 70%–88%`) into which the stationery card tucks, wrapped horizontally with a **sheer ivory silk organza bow** and anchored at exact centre (`x: 50%, y: 74%–85%`, `1420–1632 px`) by the **circular embossed antique-gold 7-leaf botanical wax seal** (`#9C8048` / `#C9AE74`) with two small sprigs of white gypsophila & olive tucked symmetrically beside the seal (`x: 26%–74%, y: 74%–85%`). | **None** (the painted wax seal is the hero craft focal point directly beneath the date!) |
| **D. Lower Sage-Linen Plinth & Scroll Cue** | `88%–100%` (`1690–1920 px`) | Calm alabaster paper & soft **sage raw-linen fold** at bottom-right (`x: 68%–100%`) and gypsophila cluster at far bottom-left (`x: 0%–26%`), leaving `x: 30%–70%, y: 89%–97%` calm warm alabaster (`#EDE6DA`). | **YES**: Italic `"Scroll down for details"` + hairline scroll indicator (`y: 90%–95%`, `#4E3B29` at `8.4 : 1`). |

---

### 2.3 Scene 2 — Countdown (`countdown-sage-plaster.jpg` + 4× `countdown-vellum-plaque.webp`)

Re-imagines `verse.jpg`'s sunlit conservatory limewash mood as an architectural limestone-and-plaster sanctuary with calm central reading contrast:

| Band | Viewport `y` (`1920h` px) | Painted Artwork in `countdown-sage-plaster.jpg` | Live DOM Overlay (`x: 16%–84%`) |
|---|---|---|---|
| **A. Overhanging Olive & Gypsophila Arch** | `0%–15%` (`0–288 px`) | Pale carved Cambridge limestone conservatory arch moulding along the very top edge (`y: 0%–7%`) draped with airy overhanging branches of **warm olive leaves and snow-white gypsophila panicles** (`y: 4%–15%`), lit from upper-left. | **None** |
| **B. Calm Sage-Alabaster Limewash Quiet Band** | **`16%–78%`** (`307–1498 px`) across **`x: 16%–84%`** (`173–907 px`) | **Smooth, hushed pale warm sage-parchment Venetian limewash wall (`#EFECE2` → `#E6E2D5`, `ΔL ≤ 3.5%`)**, completely free of branches, blossoms, cracks, or blotchy bokeh. Trailing olive twigs & gypsophila stay strictly in the outer side margins (`x: 0%–15%` and `x: 85%–100%`). | **YES**:<br>• `y: 19%–25%`: Live Arabic *In Sha' Allah* (`إِنْ شَاءَ ٱللَّهُ`, `#3E4624`, **`8.1 : 1`**)<br>• `y: 27%–35%`: `"WE LOOK FORWARD TO CELEBRATING WITH YOU"` (`#3A2B1D`, **`10.9 : 1`**)<br>• `y: 39%–64%`: 4× `countdown-vellum-plaque.webp` plaques (`#FAF6EF` cotton face, `#3A2B1D` numerals at **`12.1 : 1`**)<br>• `y: 67%–75%`: Hand-drawn botanical SVG rail + `"Add to Calendar"` sage pill (`#4B5538`) |
| **C. Sunlit Limestone Sill & Linen Apron** | `79%–100%` (`1517–1920 px`) | Low dressed cream limestone conservatory sill (`y: 82%–100%`) draped on the left with a soft **sage washed-linen cloth** and accented at the corners with resting white gypsophila sprigs and a small antique-gold wax seal stamp tool. | **None** |

---

### 2.4 Scene 3 — Closing (`closing-olive-sanctuary.jpg`)

Honours `footer.jpg`'s signature cream-on-olive finale (`--bt-cream` + `.bt-oval` double-oval monogram crest + script names + date) while fixing `footer.jpg`'s bright-dapple contrast flaw by deepening the central Venetian olive plaster wash to a rich, velvety botanical sanctuary:

| Band | Viewport `y` (`1920h` px) | Painted Artwork in `closing-olive-sanctuary.jpg` | Live DOM Overlay (`x: 16%–84%`) |
|---|---|---|---|
| **A. Canopy of Olive Boughs & Gypsophila** | `0%–15%` (`0–288 px`) | Graceful overarching boughs of **warm olive foliage, white garden rosebuds, and cloud-like white gypsophila** (`y: 0%–15%`) catching warm morning rim-light against deep olive plaster. | **None** |
| **B. Deep Botanical Olive Sanctuary Quiet Band** | **`16%–76%`** (`307–1459 px`) across **`x: 16%–84%`** (`173–907 px`) | **Rich, serene, uniform deep sage-olive Venetian plaster wash (`#353E27` → `#3E482E`, `ΔL ≤ 3.5%`)** with subtle matte cotton-rag tooth and **zero bright sun blotches, zero leaves, and zero stems** inside `x: 16%–84%, y: 16%–76%`. Soft dappled golden-olive leaf light and delicate gypsophila clusters stay strictly along the outer frame (`x: 0%–15%`, `x: 85%–100%`). | **YES** (`--bt-cream: #FAF7F0` & `--bt-gold-bright: #D8BE82`, **`10.4 : 1`** contrast, zero scrim):<br>• `y: 18%–31%`: Live Arabic *Surah Ar-Rum 30:21* (`وَمِنْ آيَاتِهِ...`)<br>• `y: 33%–43%`: Italic translation + `SURAH AR-RUM 30:21`<br>• `y: 45%–48%`: `"MAY ALLAH BLESS OUR UNION"` + botanical gold SVG divider<br>• `y: 50%–63%`: Double-oval `.bt-oval` botanical monogram crest (`H & F`)<br>• `y: 65%–74%`: `Imperial Script` couple names (`Hafsa & Farhan`) + tracked lining date |
| **C. Lower Wreath & Silk Ribbon Base** | `77%–100%` (`1478–1920 px`) | Symmetrical lower cradle of **intertwined olive branches, white gypsophila panicles, ivory garden roses, and a trailing sheer cream silk organza ribbon** resting along a shadowy limestone ledge (`y: 78%–100%`). | **None** |

---

## 3. Rendering Style DNA & `#0057FF` Chroma-Key Engineering

### 3.1 Painterly Medium & Tactile Grammar
- **Medium**: Heirloom English-garden botanical illustration in **translucent botanical watercolor, matte opaque gouache, and whisper-fine warm sepia-olive pen-and-ink (`#463626` / `#3E4B28`) on cold-press mould-made cotton-rag paper (`#F5EFE6`)** with natural deckled paper fibres and subtle cold-press tooth.
- **Edgework & Shading**: Soft two-to-three-step botanical wash modelling; fine pigment-matched hairline contours (`~1px` at `1080w` in warm walnut `#463626`, olive `#3A4424`, antique bronze `#6E5830`, and warm sand `#C8BCA6` on white petals). **Zero heavy black ink outlines, zero 3D plastic gloss, zero photorealistic camera lens blur, zero CGI bloom.**
- **Lighting**: Soft natural morning conservatory sunlight entering from the **upper-left (`~38°`)**, casting gentle warm oat-umber (`#D6CBB9`) and olive-moss (`#495233`) shadows to the lower-right.

### 3.2 `#0057FF` Chroma-Key Color-Separation Rules
All 11 transparent `.webp` assets are generated on solid flat `#0057FF` (`RGB(0, 87, 255)`, `Hue 220°`) and keyed via `workflow/tools/key.py`:
1. **Strict Warm-Green Discipline (`G > R > B`, `G >> B`)**: Botanical greens frequently drift toward silvery blue-eucalyptus (`Hue 165°–200°`), which gets eaten by `#0057FF` chroma-keying. Every prompt explicitly locks foliage to **warm yellow-undertone Mediterranean olive, bay-sage, and moss (`#5A6B38`, `#6E7F46`, `#3E4B28`, `#7D8C54`, `Hue 72°–98°`)** with **zero blue-eucalyptus, zero glaucous blue-grey, zero teal, and zero cyan**.
2. **Warm Chalk-Ivory Gypsophila & Organza**: Tiny white *gypsophila* florets and sheer silk ribbons must be painted in **opaque warm chalk-ivory (`#FBF8F0`) shaded with warm oat-sand (`#DDD2BC`)** — never semi-transparent over `#0057FF` (which pulls blue through the ribbon) and never cool grey-white (`#E6ECF2`). Sheer organza ribbons are rendered as **opaque pale champagne-ivory silk (`#F7F1E4` with `#E2D6C0` fold lines)** inside the silhouette so zero `#0057FF` bleeds through!
3. **Warm Honey-Amber Crystal & Porcelain**: Crystal *attar* perfume vials use **warm golden-champagne amber crystal (`#E8C982` / `#B8893A`)**, and teacups use **warm bone-china cream (`#FAF5EA`) with gold rims** — never clear/blue-tinted crystal.

---

### 3.3 Canonical `+ STYLE` Block (Included in All 14 Prompts)

> **STYLE:** Heirloom botanical wedding stationery illustration in refined translucent watercolor, matte opaque gouache, and delicate warm sepia-olive ink (#463626, #3E4B28) on cold-press mould-made cotton-rag paper (#F5EFE6) with subtle natural paper tooth. Soft natural morning window light from the upper-left, gentle warm oat-umber (#D6CBB9) and deep olive-moss (#3E4B28) shadows, darkest shadow tone deep espresso-walnut (#36281B), never pure black. Tactile natural materials: deckle-edged cream cotton-rag paper (#FAF6EF), pale champagne-ivory silk organza ribbon (#F7F1E4), burnished antique-gold botanical wax seals (#9C8048 with #C9AE74 relief highlights and #5E4A24 crevices), warm washed sage-olive raw linen (#788456), and airy clusters of tiny five-petalled cream-white gypsophila baby's breath (#FBF8F0 shaded with warm sand #DDD2BC) paired with slender warm yellow-toned olive and bay-sage leaves (#5A6B38, #6E7F46, #3E4B28). Crisp hand-painted botanical craftsmanship; NO black comic outlines, NO 3D CGI render, NO plastic sheen, NO photorealistic camera blur, NO lens flare. Strictly NO blue, cyan, teal, cool blue-eucalyptus, slate grey, indigo, or violet anywhere on the subject. Strictly aniconic Islamic Nikah aesthetic: NO people, NO faces, NO hands, NO animals, NO birds, NO butterflies, NO insects, NO text, NO letters, NO calligraphy, NO monograms, NO numbers, NO watermark, NO outer frame.

### 3.4 Canonical `+ KEY` Block (Appended to All 11 Transparent `.webp` Prompts)

> **KEY:** Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero gradient, zero paper texture on the blue, zero vignette, zero floor, zero cast shadow, and zero reflection on the blue. Crisp, fully opaque subject silhouettes (render silk organza ribbons as opaque pale champagne-ivory silk #F7F1E4 with painted fold lines, never semi-transparent over the blue) with zero blue spill or fringe on white gypsophila petals or leaves. All foliage is strictly warm yellow-undertone olive and moss-sage (#5A6B38, #6E7F46, #3E4B28) with Green > Red > Blue and zero cool blue-green. Leave at least 6% clean empty solid #0057FF margin around all outer edges.

---

## 4. Complete 14-Asset Manifest & Ready-to-Use Cursor Generate Image Prompts

### 4.1 Master Asset Budget & Wiring Table

| # | Filename | Section & Role | Parallax `data-depth` | Format & Aspect | Export Dimensions | Max Size Budget |
|---|---|---|---|---|---|---|
| 1 | `opening-botanical-plate.jpg` | `opening` full-bleed stationery & sage-linen hero plate (`type: 'image'`) | Ken Burns `1.0→1.05` | Opaque JPG (`9:16`) | `1080 × 1920` | `≤ 400 KB` |
| 2 | `couple-botanical-valance.webp` | `couple` full-width overhanging top garland valance | `-0.04` | Transparent WebP (`3:1`) | `1200 × 400` | `≤ 220 KB` |
| 3 | `family-orangery-crest.webp` | `couple` Family card top architectural & botanical crest (×2) | `0` (card-anchored) | Transparent WebP (`2:1`) | `720 × 360` | `≤ 170 KB` |
| 4 | `family-gypsophila-corner.webp` | `couple` Family card L-corner ornament (CSS-mirrored ×4) | `0` (card-anchored) | Transparent WebP (`1:1`) | `400 × 400` | `≤ 120 KB` |
| 5 | `countdown-sage-plaster.jpg` | `countdown` sunlit sage-limewash orangery backdrop | `+0.12` | Opaque JPG (`9:16`) | `1080 × 1920` | `≤ 400 KB` |
| 6 | `countdown-vellum-plaque.webp` | `countdown` wax-sealed deckle cotton unit plaque (×4) | `-0.03` | Transparent WebP (`~3:4`) | `260 × 340` | `≤ 75 KB` |
| 7 | `celebration-olive-toran.webp` | `celebrations` event card overhanging top botanical swag | `0` (card-anchored) | Transparent WebP (`~3.4:1`) | `960 × 280` | `≤ 175 KB` |
| 8 | `celebration-botanical-corner.webp` | `celebrations` event card bottom-left corner sprig (CSS-mirrored) | `0` (card-anchored) | Transparent WebP (`1:1`) | `360 × 360` | `≤ 110 KB` |
| 9 | `date-wax-medallion.webp` | `celebrations` event date deckle-paper & gold-rim medallion | `-0.02` | Transparent WebP (`1:1`) | `260 × 260` | `≤ 75 KB` |
| 10 | `motif-mehndi.webp` | `celebrations` Event 1 still life (*Mehendi / Garden Henna*) | `-0.03` | Transparent WebP (`1:1`) | `320 × 320` | `≤ 95 KB` |
| 11 | `motif-nikah.webp` | `celebrations` Event 2 still life (*The Nikkah*) | `-0.03` | Transparent WebP (`1:1`) | `320 × 320` | `≤ 95 KB` |
| 12 | `motif-walima.webp` | `celebrations` Event 3 still life (*Walima / Wedding Reception*) | `-0.03` | Transparent WebP (`1:1`) | `320 × 320` | `≤ 95 KB` |
| 13 | `rsvp-envelope-tableau.webp` | `rsvp` header open-envelope, wax-seal & brass pen tableau | `+0.05` | Transparent WebP (`~12:7`) | `960 × 560` | `≤ 220 KB` |
| 14 | `closing-olive-sanctuary.jpg` | `closing` deep sage-olive plaster & gypsophila wreath sanctuary | `+0.12` | Opaque JPG (`9:16`) | `1080 × 1920` | `≤ 400 KB` |

*(Total: **14 generated assets** — 2× `audit.sh`'s `≥ 7` minimum, every single file `≤ 400 KB` and well under the `650 KB` hard ceiling.)*

---

### 4.2 Ready-to-Use Cursor Generate Image Prompts (Self-Contained)

#### Prompt 1 — `opening-botanical-plate.jpg` (`1080×1920` Opaque `9:16` JPG, `≤ 400 KB`)
- **Quiet Band Verified**: `x: 16%–84%` (`173–907 px`), `y: 18%–68%` (`346–1306 px`) plain cream cotton card (`#FAF6EF`); wax seal anchored at `x: 40%–60%, y: 74%–85%`.
> **Prompt:** Vertical 9:16 overhead flat-lay botanical wedding stationery illustration on a warm sunlit alabaster stone surface (#EFE9DE). Rising up from an open handmade ivory cotton envelope pocket in the lower portion of the frame (70% to 88% height) is a tall upright hand-moulded cream cotton-rag stationery card (#FAF6EF) spanning from 15% to 72% height and 12% to 88% width, with softly deckled paper edges and a whisper-faint blind-debossed inner hairline margin. CRITICAL QUIET ZONE: the entire central face of the cream cotton card from 18% to 68% height and 16% to 84% width is completely blank, smooth, uniform warm cream cotton paper (#FAF6EF to #F4EDE2) with zero flowers, zero leaves, zero ribbons, zero shadows, and zero writing. Across the envelope V-flap pocket near the bottom (between 74% and 85% height, centred horizontally at 50% width), a pale champagne-ivory silk organza ribbon wraps horizontally and is sealed at the exact centre by a circular embossed antique-gold wax seal (#9C8048 with #C9AE74 highlights) bearing a raised seven-leaf olive stem emblem, with two delicate sprigs of tiny five-petalled cream-white gypsophila baby's breath and slender warm olive leaves (#5A6B38) tucked symmetrically under the left and right sides of the wax seal (staying strictly below 72% height). Framing ONLY the outer corners and narrow side edges outside the card: folded warm sage-olive washed raw linen cloth (#788456) in the upper-right corner (0% to 14% height) and lower-right corner (86% to 100% height), an airy spray of white gypsophila and warm olive leaves in the upper-left corner (staying above 16% height and left of 15% width), and a small cluster of white gypsophila in the far bottom-left corner, leaving the bottom-centre strip (89% to 97% height, 30% to 70% width) calm warm alabaster. Heirloom botanical watercolor, matte opaque gouache, and delicate warm sepia-olive ink (#463626, #3E4B28) on cold-press cotton-rag paper, soft morning window light from upper-left, warm oat-umber shadows (#D6CBB9), zero black outlines, zero 3D render, zero photorealistic blur, zero blue or cool blue-eucalyptus anywhere, strictly aniconic: NO people, NO hands, NO animals, NO birds, NO insects, NO text, NO letters, NO calligraphy, NO numbers, NO border.

---

#### Prompt 2 — `couple-botanical-valance.webp` (`1200×400` Transparent WebP `3:1`, `≤ 220 KB`)
- **Geometry Verified**: Full-width horizontal top valance; shallow centre drop (`y ≤ 48%`) with central gold leaf wax seal, slightly deeper side swags (`y ≤ 82%`), `≥ 6%` `#0057FF` margin at sides and bottom.
> **Prompt:** Wide horizontal 3:1 botanical garland valance designed to hang from the top edge of a wedding invitation page: a symmetrical horizontal arrangement of slender warm Mediterranean olive branches (#5A6B38, #6E7F46) and cloud-like clusters of tiny five-petalled cream-white gypsophila baby's breath (#FBF8F0 shaded with warm sand #DDD2BC), interwoven with a graceful opaque pale champagne-ivory silk ribbon (#F7F1E4 with warm oat fold lines) draped in two gentle swags; at the exact top-centre sits a circular embossed antique-gold wax seal (#9C8048 with #C9AE74 relief) stamped with a tiny olive sprig; the centre keeps a shallow graceful profile (occupying the upper 48% of the frame height) while tapering sprays of olive leaves and gypsophila dip slightly deeper toward the left and right quarter-points (up to 80% height). Front view, strictly symmetrical. Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626) on cold-press cotton-rag texture, soft morning light from upper-left, zero black outlines, zero 3D gloss, strictly aniconic, NO people, NO birds, NO insects, NO text, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero gradient, zero texture, zero shadow, and zero reflection on the blue; crisp opaque silhouette edges (silk ribbon rendered fully opaque ivory #F7F1E4, never translucent over the blue) with zero blue spill; all greens strictly warm yellow-toned olive and moss-sage (#5A6B38, #6E7F46, #3E4B28) with zero blue-eucalyptus or teal; leave at least 8% clean #0057FF margin at the bottom and left/right ends.

---

#### Prompt 3 — `family-orangery-crest.webp` (`720×360` Transparent WebP `2:1`, `≤ 170 KB`)
- **Geometry Verified**: Symmetrical `2:1` top card crest with flat horizontal base along lower edge to seat cleanly onto each Family stationery card.
> **Prompt:** Wide 2:1 symmetrical architectural and botanical crest ornament for the top crown of a family wedding stationery card: a low, refined classical English conservatory pediment carved from warm cream Cambridge limestone (#EDE5D6 with warm umber relief lines #8A7656) featuring a perfectly straight, flat horizontal bottom moulding bar; mounted at the exact centre of the limestone pediment is a circular embossed antique-gold wax seal (#9C8048 with #C9AE74 highlights) bearing a raised seven-leaf botanical olive stem; curving gracefully outward to the left and right from behind the wax seal along the pediment base are symmetrical sprays of airy five-petalled cream-white gypsophila baby's breath (#FBF8F0), two small ivory garden rosebuds (#FAF3E6), and slender warm yellow-toned olive and bay-sage leaves (#5A6B38, #6E7F46) tied with an opaque pale champagne-ivory silk ribbon bow (#F7F1E4). Front view, strictly symmetrical. Heirloom botanical watercolor, matte gouache, and fine warm sepia-olive ink (#463626), soft morning light, zero black outlines, zero 3D render, strictly aniconic, NO people, NO birds, NO text, NO letters, NO monograms. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero shadow, zero gradient, and zero texture on the blue; crisp opaque edges with zero blue fringe; all foliage strictly warm yellow-toned olive (#5A6B38, #6E7F46) with zero cool blue-green; leave at least 7% clean #0057FF margin on all four sides.

---

#### Prompt 4 — `family-gypsophila-corner.webp` (`400×400` Transparent WebP `1:1`, `≤ 120 KB`)
- **Geometry Verified**: Top-left L-corner (`x < 34%` or `y < 34%`), leaving inner quadrant `x > 34%, y > 34%` 100% pure `#0057FF` so CSS mirroring across 4 card corners never touches inner card copy.
> **Prompt:** Square 1:1 L-shaped botanical corner ornament for the top-left corner of a wedding card: anchored near the top-left corner by a dainty opaque pale champagne-ivory silk knot (#F7F1E4) and a miniature antique-gold botanical wax droplet (#AD9054), from which one slender tapering spray of warm olive leaves (#5A6B38, #6E7F46) and tiny five-petalled cream-white gypsophila blossoms (#FBF8F0) extends horizontally to the right along the top edge, and a matching slender tapering spray extends vertically downward along the left edge. CRITICAL EMPTY INTERIOR: the entire lower-right inner area (from 34% to 100% width AND 34% to 100% height) is completely empty solid flat #0057FF blue so text inside the card is never touched. Front view. Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626), soft morning light, zero black outlines, strictly aniconic, NO insects, NO text, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero shadow or gradient on the blue; crisp opaque petals and silk knot with zero blue spill; all greens strictly warm yellow-toned olive (#5A6B38, #6E7F46) with zero blue-eucalyptus; leave at least 6% clean #0057FF margin along the outer top and left edges.

---

#### Prompt 5 — `countdown-sage-plaster.jpg` (`1080×1920` Opaque `9:16` JPG, `≤ 400 KB`)
- **Quiet Band Verified**: `x: 16%–84%` (`173–907 px`), `y: 16%–78%` (`307–1498 px`) smooth warm sage-alabaster limewash (`#EFECE2` → `#E6E2D5`, `ΔL ≤ 3.5%`).
> **Prompt:** Vertical 9:16 painted interior wall of a sunlit English conservatory orangery with botanical framing around a vast, serene central limewash wall. Across the top 14% of the frame, a pale carved cream limestone conservatory arch cornice (#EAE2D3) is draped with airy overhanging branches of warm Mediterranean olive leaves (#5A6B38, #6E7F46) and delicate clusters of tiny cream-white gypsophila baby's breath (#FBF8F0). Along ONLY the far left and far right outer borders (occupying no more than 14% width on each side), slender trailing olive twigs and tiny white gypsophila sprays frame the plaster wall. Across the bottom 19% of the frame (81% to 100% height), a dressed cream limestone window sill holds folded warm sage-olive raw linen cloth (#788456) on the left, a small cluster of white gypsophila and olive sprigs, and a turned brass-and-walnut wax seal stamp resting near the right corner. CRITICAL QUIET ZONE: the entire central expanse from 16% to 78% height and 16% to 84% width is a completely smooth, calm, unbroken pale warm sage-parchment Venetian limewash plaster wall (#EFECE2 blending Imperceptibly to #E6E2D5) with subtle matte cotton-rag tooth and ZERO branches, ZERO flowers, ZERO blotchy bokeh spots, ZERO architectural seams, and ZERO hard shadows. Heirloom botanical watercolor and matte gouache on cold-press cotton-rag paper, soft upper-left morning sunlight, zero black outlines, zero 3D render, zero photorealistic camera blur, zero blue or cyan anywhere, strictly aniconic: NO people, NO birds, NO insects, NO text, NO letters, NO numbers, NO border.

---

#### Prompt 6 — `countdown-vellum-plaque.webp` (`260×340` Transparent WebP `~3:4`, `≤ 75 KB`)
- **Quiet Face Verified**: Plain cream cotton-vellum inner face (`#FAF6EF`) occupies `≥ 74%` of plaque area (`x: 15%–85%, y: 20%–88%`) for crisp live countdown numerals and labels.
> **Prompt:** Upright 3:4 portrait miniature handmade stationery plaque for a wedding countdown unit: a rectangular vertical card of thick hand-moulded cream cotton-rag paper (#FAF6EF) with softly deckled organic edges and a fine inner blind-debossed antique-gold hairline border (#B89958); pinned centred at the very top edge of the card is a small circular embossed antique-gold botanical wax seal (#9C8048 with #C9AE74 relief) stamped with a tiny three-leaf olive motif, with two tiny warm olive leaves (#5A6B38) and three miniature white gypsophila florets (#FBF8F0) tucked neatly behind the top seal (confined strictly within the top 18% of the plaque height). CRITICAL QUIET FACE: at least 74% of the plaque (from 20% to 90% height and 15% to 85% width) is a completely plain, flat, smooth, unornamented cream cotton-rag paper surface (#FAF6EF) with zero texture blotches, zero flowers, zero watermark, and zero text. Front view, strictly symmetrical. Heirloom botanical watercolor, matte gouache, and fine warm sepia-olive ink (#463626), zero black outlines, zero 3D gloss, strictly aniconic, NO text, NO numbers, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero drop shadow or gradient on the blue; crisp opaque deckled paper edges with zero blue spill; leave at least 7% clean #0057FF margin on all sides.

---

#### Prompt 7 — `celebration-olive-toran.webp` (`960×280` Transparent WebP `~3.4:1`, `≤ 175 KB`)
- **Geometry Verified**: Symmetrical horizontal botanical swag for the top edge of Celebration event cards.
> **Prompt:** Wide horizontal 3.4:1 botanical festoon swag for the top border of a wedding celebration card: a graceful symmetrical horizontal garland of slender warm Mediterranean olive branches (#5A6B38, #6E7F46), airy clusters of tiny five-petalled cream-white gypsophila baby's breath (#FBF8F0), and three small cupped ivory-cream English garden rosebuds (#FAF2E4 with warm apricot-sand centres #E3C9A2) arranged around a central opaque pale champagne-ivory silk ribbon bow (#F7F1E4 with warm oat shading) and a small oval antique-gold botanical wax seal charm (#AD9054) at the centre; the garland tapers cleanly toward both left and right ends with slender olive leaves and gypsophila buds. Front view, strictly symmetrical. Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626), soft morning light, zero black outlines, zero 3D gloss, strictly aniconic, NO birds, NO insects, NO text, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero shadow or gradient on the blue; crisp opaque silhouette edges (silk bow rendered fully opaque #F7F1E4) with zero blue fringe; all greens strictly warm yellow-toned olive and bay-sage (#5A6B38, #6E7F46) with zero blue-eucalyptus; leave at least 7% clean #0057FF margin on all four sides.

---

#### Prompt 8 — `celebration-botanical-corner.webp` (`360×360` Transparent WebP `1:1`, `≤ 110 KB`)
- **Geometry Verified**: Bottom-left corner sprig (`x < 34%` or `y > 66%`), leaving upper-right `x > 34%, y < 66%` 100% pure `#0057FF` (mirrored via `scaleX(-1)` for bottom-right).
> **Prompt:** Square 1:1 bottom-left botanical corner ornament for a wedding event card: anchored in the bottom-left corner by a small ivory garden rosebud (#FAF2E4) tied with a dainty opaque champagne-ivory silk ribbon tie (#F7F1E4), with one slender spray of warm yellow-toned olive leaves (#5A6B38, #6E7F46) and tiny cream-white gypsophila blossoms (#FBF8F0) reaching upward along the left edge, and a second slender spray of olive leaves and gypsophila extending horizontally to the right along the bottom edge. CRITICAL EMPTY INTERIOR: the entire upper-right quadrant (from 34% to 100% width AND 0% to 66% height) is completely empty solid flat #0057FF blue. Front view. Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626), soft morning light, zero black outlines, strictly aniconic, NO insects, NO text, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero shadow or gradient on the blue; crisp opaque edges with zero blue spill; all greens strictly warm yellow-toned olive (#5A6B38, #6E7F46) with zero cool blue-green; leave at least 6% clean #0057FF margin along the outer bottom and left edges.

---

#### Prompt 9 — `date-wax-medallion.webp` (`260×260` Transparent WebP `1:1`, `≤ 75 KB`)
- **Quiet Centre Verified**: Smooth plain cream cotton centre (`#FAF6EF`) occupies `≥ 68%` of diameter (`x: 16%–84%, y: 16%–84%`) for crisp live event date & month.
> **Prompt:** Symmetrical 1:1 circular-octagonal botanical stationery date medallion: an outer wreath ring of slender warm olive leaves (#5A6B38, #6E7F46), tiny five-petalled cream-white gypsophila florets (#FBF8F0), and a fine burnished antique-gold double rim (#AD9054) crowned at the very top with a tiny embossed gold leaf seal bead, framing a large circular deckle-edged cream cotton-rag paper centre (#FAF6EF). CRITICAL QUIET CENTRE: the central plain cream cotton-rag circle occupies at least 68% of the medallion width and height and is completely flat, smooth, blank #FAF6EF paper with zero pattern, zero embossing, zero leaves, and zero text. Front view, strictly symmetrical. Heirloom botanical watercolor, matte gouache, and fine warm sepia-olive ink (#463626), zero black outlines, zero 3D render, strictly aniconic, NO text, NO numbers, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero shadow or gradient on the blue; crisp opaque outer foliage edges with zero blue fringe; all greens strictly warm yellow-toned olive (#5A6B38, #6E7F46); leave at least 7% clean #0057FF margin on all sides.

---

#### Prompt 10 — `motif-mehndi.webp` (`320×320` Transparent WebP `1:1`, `≤ 95 KB`)
- **Role**: Aniconic *Mehendi / Garden Henna* still life for Event 1.
> **Prompt:** Square 1:1 painted English-garden Muslim Mehndi celebration still life at gentle three-quarter front view, resting on a small folded swatch of warm sage-olive washed linen (#788456): a petite hammered antique-brass footed bowl (#A68646) filled with smooth rich olive-moss henna paste (#4A592C), beside a fine cream bone-china teacup and saucer (#FAF5EA) with a delicate antique-gold rim holding fragrant golden herbal tea, accented at the base with fresh warm-green henna and olive sprigs (#5A6B38), two small dried rosebuds, and a cluster of tiny white gypsophila baby's breath (#FBF8F0). Compact, balanced vignette. Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626), soft upper-left morning light, zero black outlines, zero 3D gloss, strictly aniconic: NO hands, NO fingers, NO people, NO animals, NO birds, NO text, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero cast shadow or gradient on the blue; crisp opaque edges with zero blue spill; all greens strictly warm yellow-toned olive and henna-leaf green (#5A6B38, #4A592C) with zero cyan or blue; leave at least 8% clean #0057FF margin on all sides.

---

#### Prompt 11 — `motif-nikah.webp` (`320×320` Transparent WebP `1:1`, `≤ 95 KB`)
- **Role**: Aniconic *Nikkah* ceremony still life for Event 2 (zero visible writing on scroll, warm honey-amber crystal *attar* bottle).
> **Prompt:** Square 1:1 painted botanical Nikah ceremony still life at gentle three-quarter front view, resting on a small folded cream cotton-and-sage linen cloth (#EAE3D5, #788456): a rolled handmade deckle-edged ivory cotton-rag marriage scroll (#FAF6EF) tied around the middle with an opaque pale champagne-ivory silk ribbon (#F7F1E4) and sealed with a circular embossed antique-gold botanical leaf wax seal (#9C8048) — with ZERO visible writing or lines on the scroll — resting beside a faceted warm golden-amber crystal attar perfume bottle (#E2BE74 with antique-brass stopper #9C8048, zero clear or blue tint) and a graceful sprig of warm olive leaves (#5A6B38) and tiny white gypsophila baby's breath (#FBF8F0). Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626), soft morning light, zero black outlines, zero 3D render, strictly aniconic: NO people, NO hands, NO rings with faces, NO birds, NO text, NO Arabic letters, NO calligraphy. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero shadow or gradient on the blue; crisp opaque silhouette edges with zero blue spill; all greens strictly warm yellow-toned olive (#5A6B38, #6E7F46); leave at least 8% clean #0057FF margin on all sides.

---

#### Prompt 12 — `motif-walima.webp` (`320×320` Transparent WebP `1:1`, `≤ 95 KB`)
- **Role**: Aniconic *Walima / Wedding Reception* garden banquet still life for Event 3.
> **Prompt:** Square 1:1 painted botanical Walima wedding reception still life at gentle three-quarter front view: an heirloom scalloped antique-brass footed compote dish (#A68646 with #D4B97A highlights) holding glossy dark-amber Medjool dates (#5C3820) and peeled blanched almonds (#F2E5CE), beside a slender cream bone-china teapot (#FAF5EA with fine gold trim #B89958) and a lush posy of two cupped ivory English garden roses (#FAF2E4), warm olive leaves (#5A6B38), and airy white gypsophila baby's breath (#FBF8F0) resting on a small folded champagne-ivory linen napkin. Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626), soft morning light, zero black outlines, zero 3D gloss, strictly aniconic: NO people, NO hands, NO birds, NO insects, NO text, NO letters. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero cast shadow or gradient on the blue; crisp opaque edges with zero blue spill; all greens strictly warm yellow-toned olive (#5A6B38, #6E7F46) with zero cool blue-green; leave at least 8% clean #0057FF margin on all sides.

---

#### Prompt 13 — `rsvp-envelope-tableau.webp` (`960×560` Transparent WebP `~12:7`, `≤ 220 KB`)
- **Role**: Header still life crowning the `rsvp` section, directly inspired by `opening.jpg` & `respond.webp` wax-seal stationery craft.
> **Prompt:** Wide 12:7 symmetrical flat-lay botanical stationery tableau for an RSVP header: at the centre, a slightly angled handmade ivory deckle-edged cotton envelope (#FAF6EF with warm oat fold shadows #DFD5C5) tied with an opaque pale champagne-ivory silk ribbon (#F7F1E4) and stamped at the flap with a crisp circular embossed antique-gold seven-leaf botanical wax seal (#9C8048 with #C9AE74 relief); resting diagonally beside the right edge of the envelope is a slender vintage turned antique-brass fountain pen (#A68646) and a small round brass wax-seal stamp; framing the left and right sides of the envelope in a balanced horizontal arc are airy sprays of tiny five-petalled cream-white gypsophila baby's breath (#FBF8F0), small ivory rosebuds, and slender warm yellow-toned olive and bay-sage leaves (#5A6B38, #6E7F46) atop a small folded swatch of warm sage-olive linen (#788456). ZERO writing, ZERO lines, and ZERO marks on the envelope. Overhead view. Heirloom botanical watercolor, matte opaque gouache, and fine warm sepia-olive ink (#463626), soft upper-left morning light, zero black outlines, zero 3D gloss, strictly aniconic: NO hands, NO people, NO insects, NO text, NO letters, NO numbers. Isolated on a perfectly flat, uniform, solid pure electric blue background, hex #0057FF, edge to edge, with zero shadow or gradient on the blue; crisp opaque silhouette edges (silk ribbon rendered fully opaque ivory #F7F1E4) with zero blue spill; all foliage strictly warm yellow-toned olive (#5A6B38, #6E7F46) with zero blue-eucalyptus; leave at least 8% clean #0057FF margin on all four sides.

---

#### Prompt 14 — `closing-olive-sanctuary.jpg` (`1080×1920` Opaque `9:16` JPG, `≤ 400 KB`)
- **Quiet Band Verified**: `x: 16%–84%` (`173–907 px`), `y: 16%–76%` (`307–1459 px`) uniform deep sage-olive Venetian plaster (`#353E27` → `#3E482E`, `ΔL ≤ 3.5%`) for crisp `#FAF7F0` cream Arabic verse, `.bt-oval` monogram crest, script names & date at `10.4 : 1` contrast.
> **Prompt:** Vertical 9:16 painted botanical conservatory sanctuary backdrop in deep velvety sage-olive Venetian limewash plaster, framed along the outer perimeter by sunlit olive boughs and white gypsophila. Across ONLY the top 15% of the frame, graceful overarching boughs of warm Mediterranean olive leaves (#6E7F46, #5A6B38), cupped ivory garden rosebuds (#FAF2E4), and airy panicles of tiny cream-white gypsophila baby's breath (#FBF8F0) catch warm golden morning rim-light. Along ONLY the narrow outer left and right edges (occupying no more than 14% width on each side), delicate trailing olive sprigs and tiny white gypsophila blossoms frame the vertical sides. Across the bottom 22% of the frame (78% to 100% height), a lush symmetrical cradle of intertwined olive branches, cloud-like white gypsophila clusters, two ivory English garden roses, and a trailing pale champagne-ivory silk ribbon (#F7F1E4) rests upon a shadowy carved limestone ledge. CRITICAL QUIET ZONE: the entire central oval-rectangular sanctuary from 16% to 76% height and 16% to 84% width is a completely calm, smooth, uniform deep botanical olive-cypress Venetian plaster wash (#353E27 softly grading to #3E482E) with subtle matte cotton-rag tooth and ZERO bright sun blotches, ZERO bokeh circles, ZERO leaves, ZERO twigs, and ZERO flowers intruding into the centre, providing high-contrast dark olive repose for cream typography. Heirloom botanical watercolor and matte opaque gouache on cold-press cotton-rag paper, soft morning light on the outer wreath only, zero black outlines, zero 3D render, zero photorealistic camera blur, zero blue, cyan, or cool slate-grey anywhere, strictly aniconic: NO people, NO birds, NO insects, NO text, NO letters, NO calligraphy, NO monograms, NO border.

---

## 5. Multi-Plane Parallax, Hand-Crafted SVGs & Post-Generation QA Plan

### 5.1 Multi-Plane Depth Choreography (`useDepthParallax`)
| Section | Background / Far Plane | Mid Content Plane | Foreground / Near Accent |
|---|---|---|---|
| **1. `opening`** | `opening-botanical-plate.jpg` gentle `24s` drift (`scale: 1.00 → 1.05`, `yoyo: true`) | Live *Bismillah*, Cover Verse, `Imperial Script` Names, Botanical SVG Divider, Date (`y: 20%–67%`) | Drifting `gypsophila-floret` & `gold-pollen` sprites confined to `zone: 'margins'` |
| **2. `couple`** | Subtle pressed-olive watermark SVG (`data-depth="0.08"`) on `#F3EDE4` cotton paper | Host invitation prose + 2 deckle-paper Family cards (`family-orangery-crest.webp` + 4× mirrored `family-gypsophila-corner.webp`) + `"with"` script joiner | Overhanging `couple-botanical-valance.webp` (`data-depth="-0.04"`) at top edge |
| **3. `countdown`** | `countdown-sage-plaster.jpg` (`data-depth="0.12"`, `inset: -6% 0`) | Live *In Sha' Allah* + heading + 4× `countdown-vellum-plaque.webp` (`data-depth="-0.03"`) + botanical SVG rail | Soft `gold-pollen` & `olive-leaf` margin drift |
| **4. `celebrations`** | Vertical botanical herbarium stem watermarks in side margins (`data-depth="0.07"`) | Stack of deckle-edged Event cards (`celebration-olive-toran.webp`, mirrored `celebration-botanical-corner.webp`, `date-wax-medallion.webp`, `motif-*.webp` at `data-depth="-0.03"`) + 4-swatch guest dress palette bar (`#667538`, `#F2EFEB`, `#C1A37F`, `#CBC7B7`) | Gently swaying `gypsophila-floret` & `pressed-petal` margin particles |
| **5. `rsvp`** | `rsvp-envelope-tableau.webp` (`data-depth="0.05"`) crowning the section | Rock-steady `#FAF6EF` stationery reply card (`"Kindly"` script + `"Respond"` serif + sage pill button `#4B5538`) | Subtle `gold-pollen` motes |
| **6. `closing`** | `closing-olive-sanctuary.jpg` (`data-depth="0.12"`, `inset: -6% 0`) | Live Arabic & English *Surah Ar-Rum 30:21* + *"May Allah bless our union"* + `.bt-oval` double-oval botanical monogram crest (`data-depth="-0.02"`) + script names & date | Soft `gypsophila-floret` & `gold-pollen` margin particles |

### 5.2 Post-Generation Verification Checklist (For Phase 2 / Phase 3)
1. **Chroma-key & despill (`workflow/tools/key.py`)**: Sample actual border pixels on all 11 `#0057FF` renders, run soft alpha extraction + blue despill, trim transparent ornaments to tight alpha bounds, and verify zero blue halo over both `--bt-bg-card` (`#FAF6EF`) and `--bt-bg-sanctuary` (`#363F28`).
2. **Quiet-band pixel inspection at `390×844`**: Confirm zero botanical intrusion inside `opening-botanical-plate.jpg` (`x: 16%–84%, y: 18%–68%`), `countdown-sage-plaster.jpg` (`x: 16%–84%, y: 16%–78%`), and `closing-olive-sanctuary.jpg` (`x: 16%–84%, y: 16%–76%`).
3. **File size & `audit.sh` gate**: Verify every `.jpg` is `≤ 400 KB`, every `.webp` is within its table budget (`≤ 220 KB`, well below `audit.sh`'s `650 KB` ceiling), all 14 assets are imported in `sections/` or `config/`, zero occurrences of `glass`, `backdrop-filter`, or `Math.random()` exist, and `audit.sh botanical bt` exits `0`.

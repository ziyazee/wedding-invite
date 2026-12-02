# `santorini-blue` — Reference Analysis

> **Source:** conceptual study captures of a third-party Santorini-themed wedding demo at 390×844 CSS px on mobile (`00-cover.png`, `01-after-open.png`, `02-y650.png`, `real-countdown.png`, `wheel-4.png`, `wheel-7.png`).
>
> **Originality rule:** extract only interaction patterns, viewport geometry, palette relationships and rendering *style*. Never trace, reproduce or derive from the reference's artwork, its photos, its gift-box art, its credit watermark, or the cross on its bell-tower dome. Every asset is newly generated.

---

## 1. Overall Design Identity

The reference is a sunlit Cycladic-island wedding invitation set on warm off-white paper (`~#FAF8F3`), framed by airy watercolour vignettes of whitewashed cubic houses, smooth cobalt domes, stone stairways, blue wooden doors and gates, pink bougainvillea, and a cerulean Aegean sea. All headline typography stays in the Aegean navy-to-cobalt family, with zero heavy dark scrims after opening.

Our `santorini-blue` build elevates this into **one unified fine-art Mediterranean watercolour sketchbook**:
- Consistent hand-painted cold-press watercolour + gouache across all 9 assets (replacing the reference's mix of watercolour, stock photos, and 3D clip-art).
- Deliberate quiet zones engineered into the Opening, Countdown, and Closing scenes.
- Hand-crafted Cycladic ceramic-tile plaques and drawn-on Hellenic wave/arch SVG dividers instead of unstyled text or plain rules.

---

## 2. Conceptual Interaction & Flow Analysis

### 2.1 Two-Stage Opening (`opening`)
- **Stage A — Pre-open Cycladic Cover Plaque:** Over a softly veiled/blurred vista of the caldera watercolour, a centred whitewashed Cycladic arch-topped invitation plaque (`y: 22% → 76%`, `x: 10% → 90%`) presents an Aegean emblem, stacked serif names (`Aarav & Kritika`), a diamond hairline ornament, wedding date, *"Cordially Invites"*, and a solid Aegean-navy **Open** CTA pill (`.sb-opening__cta`). Scroll is locked until opened.
- **Stage B — Full-Bleed Caldera Vista:** Tapping **Open** starts music, unlocks scroll, dissolves the cover plaque, clears the vista blur, starts a gentle 22-second Ken Burns push on `opening-caldera-scene.jpg`, and staggers in `SAVE THE DATE`, stacked Aegean-navy serif names, drawn-on diamond rule, wedding date, and scroll cue inside the upper sky quiet zone (`y: 6% → 38%`). Under `prefers-reduced-motion: reduce`, the gate is bypassed and all content appears statically.

### 2.2 Couple & Families (`couple`)
- Crowned by an overhanging Cycladic stone arch draped in magenta bougainvillea (`couple-bougainvillea-arch.webp`).
- Two content-flexible whitewashed lime-plaster family cards (`Mr. Sunil Kapoor & Mrs. Sarita Kapoor` / `Mr. Rakesh Srivastava & Mrs. Poonam Srivastava`), each with an overhanging smooth cobalt dome crest (`family-dome-crest.webp`), mirrored terracotta *pithari* & bougainvillea corners (`family-bougainvillea-corner.webp`), and a Cycladic olive-wreath & porcelain compass join (`sb-couple__join`) leading into the flowing script announcement of the couple's full names.

### 2.3 Countdown & Save-the-Date Calendar (`countdown`)
- Combines **two signature pieces** over `countdown-steps-scene.jpg`:
  1. **Four Cycladic Ceramic Tile Plaques** (Days, Hours, Minutes, Seconds) with cobalt glaze inner borders, corner flourishes, tabular lining numerals, live seconds roll, and a drawn-on Aegean running-wave / arcade SVG rail.
  2. **Dynamic Wedding-Month Calendar Card** computed from `data.weddingDate` — script Month + Year header (`November 2027`), Monday-start `Mo–Su` header over a cobalt glaze rule, 7-column date grid with the wedding day (`17`) encircled by a hand-drawn bougainvillea-rose heart seal, and an **Add to Calendar** link.

### 2.4 Celebrations & Timeline (`celebrations`)
- Drawn-on vertical cobalt timeline spine with glazed ceramic bead markers and a 4-way **event-type motif matcher** (Welcome/Mehendi/Haldi → amphora & olive; Sangeet/Cocktail → clinking flutes & ribbon; Wedding → smooth Cycladic dome & arch; Reception/Dinner → coastal lantern & stars).
- Each event card features a **split editorial Date Plaque** (`17 | NOVEMBER 2027` + weekday & time), overhanging `event-bougainvillea-garland.webp` top swag, mirrored `event-olive-corner.webp` corners, and Map / Apple Maps / Google Calendar / `.ics` actions.

### 2.5 RSVP (`rsvp`)
- Sunlit lime-wash stationery form crowned by `rsvp-shutter-header.webp` (arched cobalt louvered wooden Santorini shutters framed with cascading pink bougainvillea), cobalt hairline inputs, tactile attendance toggle buttons, and a drawn-on olive-wreath checkmark confirmation state.

### 2.6 Closing (`closing`)
- Full-bleed `closing-terrace-scene.jpg` (golden-hour caldera balcony with two cobalt café chairs, pink bougainvillea corners, distant islands, and a white sailboat on the lower sea band `y: 58% → 100%`), leaving `y: 8% → 56%` open pale sunlit sky for a drawn-on Aegean scallop-shell & olive SVG emblem, blessing, *"Your presence would be the greatest gift we could ask for"*, couple sign-off, and date.

---

## 3. Viewport Band Geometry (at 390×844 / 9:16 `object-fit: cover`)

Note: At 390×844 (`0.462` aspect vs `0.5625` 9:16), ~8.9% of left/right source width crops smoothly. Keep critical motifs inside `x: 9% → 91%`.

1. **`opening-caldera-scene.jpg` (1080×1920):**
   - `y: 0% → 40%`: Empty warm cream-to-pale-powder sky (`#F7F4EC` → `#EBF2F7`) — holds `SAVE THE DATE`, stacked names, diamond rule, and date.
   - `y: 42% → 92%`: Whitewashed Oia cliffside village, smooth cobalt domes (**zero crosses**), winding *kalderimi* steps down to a painted blue wooden gate, pink bougainvillea on left rocky outcrop, calm turquoise-cobalt sea on right. Completely unobstructed post-open.
   - `y: 91% → 97%`: Calm flagstone wash for scroll hint legibility; bottom edge fades smoothly to `#FAF8F3`.
2. **`countdown-steps-scene.jpg` (1080×1920):**
   - `y: 0% → 62%`: Open warm chalky lime-plaster wall (`#F3EFE6`–`#FAF8F3`) for the 4 ceramic countdown plaques + month calendar card.
   - `y: 62% → 100%`: Whitewashed stepped lane, cobalt wooden door at lower-left, terracotta *pithari* pot and cascading pink bougainvillea; top/bottom CSS mask fades into adjacent sections.
3. **`closing-terrace-scene.jpg` (1080×1920):**
   - `y: 8% → 56%`: Open luminous cream-and-powder sky for drawn-on emblem, blessing, note, sign-off, and date.
   - `y: 58% → 100%`: Whitewashed caldera terrace balustrade, two cobalt wooden café chairs, small round table, pink bougainvillea at lower corners, calm Aegean sea with one distant white sailboat; top edge masked smoothly into RSVP.

---

## 4. Colour, Contrast & Chroma-Key Strategy

- **Primary ink `#13315C` on `#FAF8F3`:** `12.2:1` WCAG AAA (and `11.3:1` on `#F3EFE6`).
- **Secondary ink `#1B4370` on `#FAF8F3`:** `9.5:1` WCAG AAA.
- **Localized cream radial halo** behind Opening (`50% 22%`) and Closing (`50% 32%`) text guarantees AAA legibility without darkening the watercolour sky.
- **Chroma-key safety rule for `key.py`:**
  - Assets containing cobalt/cerulean blues (`couple-bougainvillea-arch`, `family-dome-crest`, `event-bougainvillea-garland`, `event-olive-corner`, `rsvp-shutter-header`) **must NOT be generated on `#0057FF`**, which would erase cobalt pixels (`dist ≈ 50`). Generate them on flat chroma green `#00FF66` (keeping foliage in muted silvery-olive `#7A8F5E`–`#8A9A78`) and key with green-channel despill / `key.py --spill magenta` + edge verification on both `#FAF8F3` and `#13315C`.
  - Assets without blue (`family-bougainvillea-corner`: terracotta *pithari* + magenta bougainvillea + silvery olive) may use `#0057FF` or `#00FF66` cleanly.

---

## 5. Reusable Generate-Image Style Block

> Luminous fine-art Mediterranean watercolor and gouache illustration on cold-press cotton paper, hand-painted Aegean cobalt (#1F4E9C) and cerulean (#3E7FC4) washes, warm chalky lime-whitewash (#FAF8F3, #EDE6D6) with soft lavender-blue sunlit shadows (#C5D2E2), loose magenta-rose bougainvillea brushwork (#D85A7F, #F09BB5), muted silvery-sage olive foliage (#7E8F6C, no neon green), terracotta clay accents (#C26A4A), feathered soft-edged shadows, subtle paper grain, no harsh black ink outlines, strictly secular (no crosses on domes or arches, no religious symbols), no human or animal figures, no embedded text, no numbers, no watermarks.

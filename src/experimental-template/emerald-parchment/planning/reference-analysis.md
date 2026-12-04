# Emerald Parchment — Reference Analysis (Opening film → style language)

Source: `public/templates/emerald-parchment/intro.mp4` (1080×1920, H.264 High, 25 fps, 100 frames, 4.00 s, **has an AAC audio track**). Poster `intro.webp` (1080×1920) is the same image as frame 0.
All hex values were sampled from decoded full-resolution frames (t = 0.3, 1.0 and 3.85 s): region medians and percentiles, not single pixels. **SEE** = measured or directly visible. **INFER** = my interpretation.

Scope: this document extracts the film's **style** (palette, light, finish, line quality, negative space) for generated assets and CSS. The film's props (scroll, wax seal, ribbon, paper) are **not** an asset list. The paper/parchment concept stops at the Opening. Subjects for later sections come from Muslim wedding culture and are covered elsewhere. A PNG asset audit is out of scope for this pass.

---

## 1. Design identity

SEE: a top-down (90° overhead) photographic flat-lay. A single cream object sits centred on deep bottle-green velvet, lit by one low, warm light from the upper left that throws leaf-dapple shadows diagonally across the cloth. Props are pushed into the four corners: gypsophila with olive leaves at top-left, a repoussé brass dish at top-right, a velvet fold with gold piping at bottom-left, and gypsophila at bottom-right. The centre ~60% of the frame is empty cloth.
INFER: the mood is "quiet heirloom luxury": candlelit, hushed and tactile. The film reads as a real product photograph, not an illustration. Its richness comes from material contrast (napped velvet, matte paper, satin brass), not from colour variety.

## 2. Composition and negative space

- **Corner-anchored framing with an empty centre (SEE).** In the first frame, props fill only these areas (as % of source): TL 0–24% wide × 0–17% tall; TR 67–100% × 0–12%; BL 0–39% × 82–100%; BR 70–100% × 88–100%. The hero object fills the middle 13% of the width.
- About 60–65% of frame 0 is unbroken velvet. In the final frame the parchment covers ~94% of the width × 72% of the height.
- **Rule for every later section:** keep one hero subject (or a text block) centred, put decoration in the corners or the bottom third, and leave large areas of dark velvet as breathing room.

## 3. Palette (sampled)

### Emerald velvet: deep, warm bottle-green, low saturation (hue ≈ 110–120°, saturation 25–35%, lightness 3–20%)
| Role | Hex | Where measured |
|---|---|---|
| Crushed shadow / near-black | `#050B05` | bottom centre, frame 0 |
| Deep shadow | `#080D06` | right field, 5th percentile |
| Shadow | `#0D190C` | right, below the scroll's cast shadow |
| **Base (use as the page background)** | `#101B10` | right field, median |
| Mid | `#162215` | centre field |
| Raking-lit velvet | `#1F291B` | upper field, median |
| Lit nap | `#293527` | upper-middle light stripe |
| Light-stripe highlight | `#434933` | upper field, 95th percentile |
| Peak sheen (turns olive-gold) | `#68674A` | upper field, 99.5th percentile |
| Ribbon velvet: shadow / mid / sheen | `#1B281B` / `#34412A` / `#575C40` | t = 1.0 s |

INFER: this is **not** a jewel emerald like `#046307`. It is a forest/bottle green warmed by tungsten light, and its highlights shift toward olive-gold rather than toward mint. Do not use saturated or cool greens.

### Parchment ivory (Opening only; also the source for ivory text on dark backgrounds)
| Role | Hex |
|---|---|
| Peak lit | `#F3DAB9` (also the cap used as "white") |
| Lit | `#ECD4B3` / `#EFD7B6` |
| Base (median of the quiet area) | `#E6CCA6` |
| Lower / warmer | `#E4CBA7`, right side `#DFC49A` |
| Under leaf shadow | `#C9B08D` (deep `#9F7D53`) |
| Roll shading | `#A5845B`, core `#614B27` |
| Rolled scroll front (frame 0) | `#E6C69E`, highlight `#FADEB8` |

### Gold / antique brass (satin and worn, not mirror)
| Role | Hex |
|---|---|
| Highlight | `#CAA06D` (dish), `#BC9668` (piping), `#C8B89D` (wax seal top glint) |
| Mid brass | `#936E44` / `#856339` |
| Engraved hairline on cream | `#83623A` → `#BA986E` |
| Shadow brass | `#573F22`, deepest `#2A1704` |
| Wax seal body (darkened bronze) | `#311D0A` / `#36200B` |

### Gypsophila and foliage
| Role | Hex |
|---|---|
| Brightest floret | `#F9DDB9` |
| Lit floret | `#DABB93` |
| Shadowed floret | `#B69872` |
| Olive leaf | `#3C381D` |

**Key finding (SEE):** the film contains **no neutral white and no cool tones**. Even the "white" gypsophila peaks at `#F9DDB9`, and the brightest pixel anywhere is about `#FDE2BE`. All CSS "white" should be `#F3DAB9`. Keep blues and greys out entirely.

### Suggested CSS tokens
```
--ep-velvet-950 #050B05   --ep-velvet-900 #0B140B   --ep-velvet-800 #101B10
--ep-velvet-700 #1A261A   --ep-velvet-600 #293527   --ep-velvet-sheen #68674A
--ep-ivory-100 #F3DAB9    --ep-ivory-300 #E6CCA6    --ep-ivory-500 #C9B08D
--ep-brass-300 #CAA06D    --ep-brass-500 #936E44    --ep-brass-700 #573F22
--ep-ink-emerald #1E3A2B  --ep-ink-sepia #4A3520
```
Contrast (computed): `#F3DAB9` on `#101B10` ≈ 13:1; `#CAA06D` on `#101B10` ≈ 7.4:1 (fine for small text); `#1E3A2B` on `#E6CCA6` ≈ 7.9:1.

## 4. Lighting and atmosphere

- **Direction (SEE):** a single key light from the **upper left**, low elevation (INFER: ~20–30°). The scroll's cast shadow falls to its right. Leaf-gobo shadows run diagonally from top-left to bottom-right at ~35–40° from vertical.
- **Quality:** warm tungsten or candle light (INFER: ~3000 K). Shadow edges are soft but dappled; there is no fill light from the right.
- **Falloff (SEE):** a strong natural vignette. The lit upper-left velvet sits around `#1F291B`–`#293527`; the bottom and right corners crush to `#050B05`. Dynamic range is very high: velvet at 3–20% lightness against paper at about 85%.
- **Leaf shadows** reduce brightness by only ~15% on paper (parchment luminance 175–187 inside the shadow vs 213–220 outside) and appear as soft stripes on the velvet. They are atmosphere, not a pattern.

## 5. Materials, texture and finish

- **Velvet (SEE):** short, crushed nap with visible micro-mottling where the light falls; the shadowed areas look like flat black-green. Matte, with a slight olive sheen on the ridges.
- **Paper (SEE):** cockled and creased, with deckled torn edges and slightly scorched warm borders. *Do not reuse after the Opening.*
- **Brass (SEE):** satin, worn repoussé with crisp raised filigree, warm highlights, and no chrome or specular blowouts.
- **Rendering (INFER):** photographic still-life with an AI-video smoothness; fine detail but no harsh grain. Generated assets should look like photographs of real objects, not vector or flat illustration.
- **Depth of field (SEE):** a flat-lay, so the main plane is sharp. Only the corner gypsophila and the TR dish rim go slightly soft (they sit higher, closer to the lens). INFER: a gentle shallow-focus falloff on corner elements is in keeping; heavy bokeh is not.

## 6. Line quality of the engraved gold (guides CSS ornament)

SEE: hairline gold engraving about 2–3 px at 1080 width (≈1 CSS px on a phone). The motifs are **symmetrical** filigree finials (acanthus/fleur scrolls) on a single central dotted vertical spine, with a sprig motif (fern/olive) on the seal. Ornament is sparse and leaves lots of air around it.
Rules: use 1 px lines in `--ep-brass-500`/`--ep-brass-300`, a mirrored small finial at the centre of each divider, dotted or short-dash spines, and never heavy borders or thick frames. Use one ornament per divider, not borders on every card.

## 7. Typography (the film has no text; recommendation only)

Keep the template's existing pairing: **Cormorant Garamond** (display; 400/500, italic for names) and **Outfit** 200–300 (small caps labels and the date, letter-spacing 0.24–0.3em). This matches the fine engraved line weight. Avoid heavy scripts.

---

## 8. Opening text placement (image-aware)

### Crop maths for a 390×844 viewport, `object-fit: cover`
- Scale factor = 844/1920 = **0.4396**. The rendered film is 474.8 px wide, so **42.4 CSS px are cropped on each side** (≈ 96 source px, **8.9% of the film's width per side**). Nothing is cropped vertically.
- Visible source x range is 96–984. Conversions: `vw% = (srcX − 96.4) / 887.2`, `vh% = srcY / 1920`.
- Taller phones (9:20 or narrower) crop a little more from the sides; all horizontal zones below are centred, so they stay valid.

### Final frame (t ≈ 3.85 s, held) at 390×844
| Zone | Source px | Viewport |
|---|---|---|
| Top roll band | y 285–400 | 14.8–20.8% vh |
| Soft shadow under the roll | y 400–520 | 20.8–27% vh |
| Evenly lit sheet | y 520–1620 | **27–84% vh** |
| Bottom torn edge | y 1657–1669 | 86.3–86.9% vh |
| Paper left/right edges | x 28–63 / 1043–1063 | **off-screen**: the sheet spans the full phone width |
| Leaf shadow on the paper (median `#C9B08D`) | x ≤ 350, y 400–1400 | 0–29% vw, 21–73% vh |
| Brightest area (`#E6CCA6`–`#ECD4B3`) | x 360–720, y 540–1100 | 30–70% vw, 28–57% vh |
| Slightly darker right margin (luminance ~195–205) | x ≥ 900 | ≥ 90% vw |

**Quiet area: 27–82% vh × 8–92% vw.** The sheet opens symmetrically around y ≈ 1000 source px (**≈ 52% vh**): the roll rises from y ≈ 666 at 2.4 s to 285, and the bottom edge falls from ≈ 1515 to 1665. A block centred near 53% vh therefore stays put on the paper while it finishes opening.

At reveal start (t ≈ 2.4–2.6 s) the sheet only covers **≈ 35–78% vh**, so the text block must fit inside that band.

### Names block (names + "&" + date only)
- Block spans **38–72% vh**, centred horizontally at 50% vw, max width **76% vw** (12–88%, ≈ 296 px).
- Line positions (cap-height centres): Name 1 ≈ **43% vh**, "&" ≈ **52%**, Name 2 ≈ **60%**, date ≈ **69%**.
- Sizes at 390 px: names ≈ 40–46 px Cormorant Garamond 500 italic; "&" ≈ 28–32 px Cormorant italic; date ≈ 12–13 px Outfit 300, uppercase, letter-spacing 0.28em (or 17–18 px Cormorant 500).
- The left 12–29% vw of the block overlaps the soft leaf shadow. Dark ink still reads at ≈ 5.8:1 there, so no shifting is needed. Optionally nudge the block to 52% vw to sit more in the brightest area.

### Ink and glow
- Names: deep emerald ink **`#1E3A2B`** (7.9:1 on `#E6CCA6`; 5.8:1 on the leaf-shadow `#C9B08D`).
- "&" and an optional 1 px finial rule: antique brass **`#8A6534`** (≈ 3.4:1, acceptable only because the glyph is large and decorative).
- Date: sepia **`#4A3520`** (≈ 7.4:1).
- Use `mix-blend-mode: multiply` on the ink so paper fibres show through, making it read as printed rather than overlaid.
- On ivory the glow should be a *light* halo, not a dark one: `text-shadow: 0 1px 0 rgba(255,244,224,.35), 0 0 1px rgba(246,226,196,.6)` for a pressed-ink edge.
- Optionally add a warm lift behind the block: `radial-gradient(ellipse 62% 38% at 50% 54%, rgba(246,226,196,.30), transparent 70%)` to soften the leaf shadow under the text.
- No dark scrims on the parchment.

### Timing
Measured motion (mean frame difference, downscaled greyscale):
- 0–0.56 s: nearly static.
- 0.6–1.0 s: the ribbon unties and slides off horizontally at ≈ 61% vh.
- 1.2–3.0 s: the scroll unrolls (biggest change 1.5–2.2 s).
- 3.0–3.7 s: the roll settles and flattens upward.
- 3.7–4.0 s: residual settling only.

Recommended reveal: start **2.45 s** with an ink-soak effect (opacity 0→1, `blur(6px)`→0, letter-spacing −0.02em→0, no vertical travel). Name 1 at 2.45 s, "&" at 2.75 s, Name 2 at 2.95 s, date at 3.3 s, each about 0.9 s long, so everything is settled by ≈ 4.2 s, just after the film holds its last frame.

### First frame (before tap)
SEE: the poster is a dark velvet field with diagonal leaf-light stripes in the upper-left half. The rolled scroll stands vertically in the centre, tied with a green velvet bow under a dark bronze seal. Gypsophila sits at TL and BR, the brass dish at TR, and the velvet fold with gold piping at BL. No text is shown, consistent with "names only on the opened parchment".

| Element | Viewport (390×844) |
|---|---|
| Scroll body | **41–57% vw, 37–88% vh** (cast shadow extends right to ≈ 67% vw) |
| Seal | ≈ 51% vw, 59% vh |
| Gypsophila TL | 0–18% vw, 0–17% vh |
| Brass dish TR | 70–100% vw, 0–12% vh |
| Velvet fold with gold piping BL | 0–37% vw, 82–100% vh |
| Gypsophila BR | 75–100% vw, 88–100% vh |
| **Quiet velvet above the scroll** | **20–80% vw, 14–34% vh** (median `#1F291B`, stripes up to `#434933`) |

**Tap-to-open button:** centred at 50% vw, **vertical centre ≈ 27% vh** (occupies ≈ 24.5–30% vh), height 44–48 px, max width 62% vw.
- Styling: ivory label `#F3DAB9` in Outfit 300, uppercase, letter-spacing 0.3em; 1 px border `rgba(202,160,109,.7)`; background `rgba(8,16,9,.38)` with `backdrop-filter: blur(6px)` to calm the light stripes behind it; glow `0 0 18px rgba(202,160,109,.22)`.
- The button fades out on tap.
- Avoid the bottom strip: the space between the BL fold and BR flowers (≈ 88–96% vh) collides with the home indicator and the scroll's foot.
- Tapping starts playback, so the audio track can play unmuted.

Desktop note (INFER): if the Opening is shown full-screen in landscape, `cover` would crop the film to a narrow horizontal band. Keep it in a phone-width column, with the side gutters filled in `--ep-velvet-950`.

---

## 9. Style rules for generated assets (same world, new subjects)

**Carry forward:** bottle-green velvet, antique satin brass, warm upper-left key light, soft leaf-dapple shadows, warm-cream highlights, photographic still-life finish, corner-anchored compositions with an empty centre, hairline symmetrical ornament.
**Do not carry forward:** paper or parchment textures, scrolls, torn edges, wax seals, ribbons, or anything that reads as "a letter".

### Global rules
1. Photographic, overhead or low three-quarter still-life. No vector, flat, cartoon or watercolour illustration.
2. One warm key light from the upper left (~3000 K) with soft falloff into near-black corners. Shadows fall to the lower right in every asset, so pieces composite consistently.
3. The palette is limited to velvet greens (`#050B05`–`#68674A`), brass (`#573F22`–`#CAA06D`) and warm cream (`#DABB93`–`#F3DAB9`). No pure white, no blue, no turquoise or enamel, no silver or chrome, no saturated jewel tones.
4. Matte surfaces with satin metal. No glossy specular blowouts, lens flares, sparkles or glitter.
5. **No text, letters, numerals, Arabic or other calligraphy, or faux script in any image.** Generated "Arabic" is gibberish and can be religiously sensitive. Real calligraphy, if wanted, must be set in CSS from a vetted source.
6. No faces or human figures (INFER: suits a conservative Kerala Muslim audience). Any use of hands is for the subject agent to decide.
7. Detail density: sparse. One hero subject per image with generous empty velvet.

### Recommended prompt preamble (opaque scenes)
> Photographic overhead still-life on deep bottle-green crushed velvet (#101B10), lit by a single low warm key light from the upper left (3000K candle-gold) with soft dappled leaf shadows raking diagonally across the cloth; antique satin brass with fine hand-engraved filigree, sprigs of warm-cream gypsophila and olive-green leaves as quiet corner accents; matte, tactile, hushed heirloom luxury; deep natural vignette falling into near-black corners; muted warm palette of bottle green, antique brass and ivory cream only; large empty dark velvet area in the centre; no pure white, no blue, no chrome, no text, no letters, no calligraphy, no people, no watermark.

### Preamble variant (transparent ornaments, generated on flat #0057FF for chroma key)
> Single isolated object, photographic still-life, antique satin brass and warm-cream tones, lit by one low warm key light from the upper left (3000K), soft form shading on the object only; placed on a perfectly flat, uniform, solid #0057FF background with no gradient, no floor, no cast shadow, no reflection and no vignette; crisp clean silhouette edges; no blue or turquoise anywhere on the object; no text, no letters, no calligraphy, no people.

Chroma-key notes: blue is a good key against warm brass and green. Avoid blue elements on the subject (Mughal-style turquoise inlay is a common failure). Fine filaments (gypsophila florets, tassels, jasmine strands, velvet fuzz) key poorly: apply despill plus a 1–2 px choke, or favour bolder silhouettes. Add the drop shadow in CSS, offset to the lower right (e.g. `drop-shadow(6px 10px 14px rgba(5,11,5,.55))`), so every ornament matches the film's light.

### Opaque scenes vs transparent ornaments
| Opaque full scenes (9:16, 1080×1920, WebP ≤ 500 KB) | Transparent ornaments (keyed PNG/WebP, ≤ 200 KB if animated) |
|---|---|
| Countdown scene: hero subject in the lower third or a corner, centre left as dark velvet for numerals | Section-divider centrepieces (small brass objects, floral sprigs) |
| Closing scene: corner-anchored composition, upper-centre empty for the closing line | Corner clusters (gypsophila and leaf sprigs in TL/BR orientation, light from the upper left) |
| Optional venue/event backdrop with the same empty-centre rule | Frames for gallery photos (thin brass, hairline engraving) |
| — | Floating accents for subtle parallax (petals, a single brass motif) |

### Keeping backdrops from competing with text
- **Text-zone luminance budget:** the central text zone (≈ 60% width × 40% height, positioned where the copy sits) must stay within `#0B140B`–`#1F291B`. No highlights brighter than `#434933` and no leaf-shadow stripes behind body copy; dapple belongs in the margins only.
- Put props in the corners or bottom third, and say so explicitly in prompts ("large empty dark velvet area in the centre").
- CSS safety net: a radial scrim behind text, `radial-gradient(ellipse 70% 45% at 50% 45%, rgba(5,11,5,.55), transparent 75%)`, plus a 2–4 px backdrop blur behind dense copy.
- Text on dark backgrounds: ivory `#F3DAB9` for body and headings, brass `#CAA06D` for labels and numerals, with a soft glow of `0 0 24px rgba(202,160,109,.18)`. Never brass on brass.
- Keep backdrop saturation low. If a generated scene is greener or cooler than `#101B10`–`#293527`, grade it warmer and darker before use rather than adjusting CSS colours to match it.

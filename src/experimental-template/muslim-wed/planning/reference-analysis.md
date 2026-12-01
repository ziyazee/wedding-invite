# `muslim-wed` — Opening Reference Analysis

**Source:** `/Users/mziya/Downloads/Luxury_wedding_entrance_video_ge…_91c77611_1080p.mp4` (1080×1920, 9:16 portrait, H.264, 24fps, 10.00s)
**Stills analysed:** `sec_01.jpg` through `sec_10.jpg` (1fps across full 10.00s duration) plus direct RGB pixel sampling on `sec_01`, `sec_07`, and `sec_10`.
**Scope:** Extract **rendering style DNA** and **Opening viewport geometry** only. Classical Western fluted columns in the source video are *not* copied into downstream assets; all generated assets translate this exact lighting, mottled sage-celadon fresco, satin Makrana marble, ivory chiffon, white rose/*mogra* florals, and champagne-brass glow into authentic Indo-Islamic royal forms.

---

## 1. Motion Progression (0.0s – 10.0s)

- **Camera movement:** One smooth, continuous forward dolly / push-in (~1.00× to ~1.33×) centred near `(50%, 50.5%)`, with zero pan, tilt, or camera shake.
- **0.0s – 2.5s (`sec_01`–`sec_03`):** Symmetric wide framing; full white floral arch garland, ivory silk swags, central crystal-and-candle chandelier (`y: 10–29%`), marble columns, and three marble steps at rest.
- **3.0s – 5.0s (`sec_04`–`sec_05`):** Left organza curtain billows inward to `x ≈ 43%`; first glowing bokeh particles appear. Avoid for poster or text reveal.
- **5.5s – 6.0s (`sec_06`):** Drapery settles back into clean vertical symmetry (`x: 0–18%` and `81–100%`); chandelier candles glow warmly.
- **6.0s – 7.5s (`sec_07`–`sec_08`):** Warm diagonal sunlight shaft sweeps gently from upper-left across the central sage plaster wall (`y: 15–45%`), accompanied by sparse floating petals.
- **8.0s – 10.0s (`sec_09`–`sec_10`):** Slow settling push to ~1.33× hold; columns frame the outer 14% margins while the central sage wall remains calm and open.

### Decisions from motion analysis
1. **Poster frame (`opening-poster.jpg`):** Extract at **`t = 0.2s` (`sec_01`)** — sharpest, completely symmetrical, drapery at rest, and seamless zero-jump transition when the user taps "Tap to Open" to start playback from `0.0s`.
2. **`revealAtSec`:** Set **`revealAtSec: 5.8`** (in `5.8–6.0s` window) — drapery billow has completely cleared, the warm 6–7s light beam blooms right behind the revealed names, and the staggered reveal finishes around `7.8s` (> 2.0s before the 10.0s end, honouring the ≥1s-before-end rule).
3. **Corner artifact mitigation:** A tiny fixed generator sparkle sits near source `(83%, 90%)` on the bottom-right step. Setting slight `object-position: 47% 48%` and subtle scale `1.05` on the media wrapper cleanly eases edge artifacts while preserving central symmetry.

---

## 2. Opening Viewport Bands (at 390×844 / 9:16 `object-fit: cover`)

Note: At 390×844 (`0.462` aspect vs `0.5625` 9:16), ~8.9% of source left/right edges crop smoothly under `object-fit: cover`.

### Obstacles
- **Upper:** Chandelier + top floral arch & silk swags occupy `y: 0% → 29%` on poster (`sec_01`) and `y: 0% → 23%` at title state (`6.0–10.0s`).
- **Sides:** Columns and draped curtains sit in `viewport x: 0–17%` and `83–100%` at `t=0s`, retreating to `viewport x: 0–8%` and `92–100%` by `t=7s`. Faint painted wall vines sit inside `viewport x: 8–25%` and `73–92%`.
- **Lower:** Floor rose/peony clusters sit at `y: 63% → 86%` on left/right bases; polished ivory marble steps occupy `y: 80% → 100%`. There is **no central obstruction** — the middle wall is an open sage-celadon fresco field.

### Placement Zones
- **Primary Title Quiet Zone (`y: 27% → 57%`, `viewport x: 18% → 82%`):**
  - *Bismillah* (`بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ`): `y: 28% → 33%`, top-centre, calm opacity reveal.
  - *Couple Names* (stacked lines with `&` ornament): `y: 35% → 50%`.
  - *Wedding Date*: `y: 52% → 57%`.
- **Tap-to-Open Seal Zone (poster pre-play):**
  - Centred at **`y: 55%`, `x: 50%`** (clear below chandelier `y: 29%` and above step florals `y: 64%`). Styled as an octagonal/cusped royal emerald-cypress wax & brass *mohr* seal (`#1F3828` fill, `#C6A45E` rim, `#F6F2E8` label) with no `backdrop-filter` glass clutter in inner sections.
- **Scroll Hint Zone:**
  - `y: 90% → 96%`, centred over the sunlit marble step (`#E6E6DC`–`#CFCBC2`).

### Pixel-Sampled Colour & Contrast Strategy
Direct `ffmpeg` RGB samples from extracted frames:
- **Central quiet-zone sage plaster `(540, 820)`:** `#9C9E7F` (`sec_01`), `#9D9F80` (`sec_07`), `#999B7C` (`sec_10`) — relative luminance `≈ 0.33`.
- **Seal-zone sage plaster `(540, 1040)`:** `#9A9C7B` (`sec_01`), `#999979` (`sec_07`), `#99987D` (`sec_10`).
- **Marble step `(540, 1680)`:** `#ADA69A` (`sec_01`), `#E6E6DC` (`sec_07`), `#CFCBC2` (`sec_10`).

**Contrast rule:** White/ivory text on `#9C9E7F` yields only ~2.6:1 (unreadable). Instead:
- Render *Bismillah*, Couple Names, and Date in **Deep Cypress-Forest Ink (`#1D2D20`)** backed by a soft, localized **radial alabaster candle-bloom veil** (`radial-gradient(ellipse 62% 24% at 50% 43%, rgba(248, 244, 234, 0.56), rgba(248, 244, 234, 0) 72%)`), achieving **> 8.5:1 WCAG AAA contrast** without darkening the artwork with a full-bleed scrim.

---

## 3. Rendering Style DNA & Reusable Prompt Style Block

- **Medium:** Soft-focus painterly digital architectural matte illustration — luminous satin surfaces, gentle fine-art grain, low-contrast milky daylight haze (~5000K) kissed by warm 2200K candle/lantern highlights and delicate golden bokeh glints.
- **Materials:** Satin Makrana ivory marble (`#F5F1E6`, `#E6E2D6`) with subtle taupe veining (`#C9C4B6`), mottled celadon-sage fresco plaster (`#9C9E7F`, `#848D6E`), matte ivory silk-organza drapery (`#F1EFE6`), brushed champagne-zardozi brass (`#C6A45E`, `#9E7B38`), jade-sage and mother-of-pearl *parchin kari* inlay, and lush cream Damascus roses, *mogra* jasmine buds, and *rajnigandha* tuberose with deep olive-cypress foliage (`#3B4A2C`).

### Reusable Style Block (for Cursor Generate Image)
> Soft-focus painterly royal architectural illustration in a luminous fine-art matte style, high-key diffuse daylight with gentle warm candle-gold highlights, subtle paper-fresco grain, feathered shadows, no harsh black outlines. Palette of creamy Makrana ivory marble (#F5F1E6, #E6E2D6), mottled celadon-sage plaster (#9C9E7F, #848D6E), brushed champagne zardozi gold (#C6A45E, #9E7B38), cream Damascus roses and mogra jasmine buds (#FAF6EC, #E2D5B5), and deep cypress-olive foliage (#3B4A2C, #5E6E42). Contemporary royal palace luxury (slender modern marble arches, ivory silk drapery, white roses and peonies, crystal candle chandeliers, fine gold-leaf hairline mouldings, pearls); no lanterns, no star motifs, no rosewater sprinklers or religious props; strictly aniconic (no human or animal figures), no embedded text, no calligraphy, no watermarks.

# Swan Lace — Cultural / Visual Direction

Template: `swan-lace` (prefix `sw`, route `/experimental/swan-lace`)
Scope: **generic, not religion-based.** No scripture, deity, place of worship or ritual object appears anywhere. The tradition drawn on is the secular European "stationery and boudoir" wedding vocabulary: pressed paper, wax seals, lace, pearls, drapery and swans.

Research was done by the orchestrator (no subagent available in this run) and written to the same depth as the other reference builds.

**Classification key:** [H] historically grounded motif, [M] modern wedding convention, [D] decorative choice.

---

## 1. Why these motifs (and why no religious ones)

| Motif | Meaning / lineage | Class | Where it is used |
|---|---|---|---|
| **Swan pair** | Monogamous, lifelong pairing; two necks forming a heart is the classic European wedding emblem. Appears in Regency and Rococo stationery and on porcelain. | [H] | Valance crest, seal, countdown scene, closing scene, date plaques |
| **Wax seal + silk tassel** | Letters were sealed in wax with a signet; a tassel on the seal cord marked formal correspondence. Reads instantly as "an invitation". | [H] | Opening gate, RSVP header |
| **Quilted (matelassé / capitonné) silk** | Diamond-quilted upholstery of salon walls and boudoir bed-heads. Gives the pale-blue field its dimensional, tactile feel. | [H] | Envelope flap, family panel texture |
| **Lace (Chantilly / Alençon scallop)** | Bridal veil and trousseau tradition. Scalloped edge is the signature outline. | [H] | Envelope flap edge, curtain trim, card edges, dividers |
| **Pearls** | Traditional bridal jewellery; stands for purity and the "something old". Used as bead rows and rails. | [H] | Countdown rail, dividers, corner studs |
| **Drapery and tie-backs** | Theatre and salon curtains parting = "the story begins". | [H] | Opening reveal, RSVP framing, closing |
| **Forget-me-not and hydrangea (pale blue)** | Forget-me-not literally means remembrance; both sit naturally in a powder-blue palette. Not tied to any religion or region. | [H] | Corners, sprites, event swag |
| **Lake, willow, balustrade** | A garden terrace over water is the natural home of swans. | [D] | Countdown and closing scenes |
| **Cameo / oval medallion** | Victorian keepsake jewellery. Frames the unit digits. | [H] | Countdown plaques |

**Never used:** crosses, crescents, om, khanda, any religious text or architecture, diyas, kolam, henna. The invitation is safe for civil, interfaith or secular couples.

## 2. Tone and copy

- Voice: soft, warm, formal-but-tender. "Together with their families", "request the pleasure of your company", "joyfully accept / regretfully decline".
- Copy stays community-neutral. Sample couple is international (Isabelle and Julian) to avoid implying a region.
- Event vocabulary supported by the motif matcher: welcome drinks / rehearsal, ceremony / vows, cocktail hour, dinner / banquet, dancing / party, brunch.

## 3. Palette

| Token | Value | Source |
|---|---|---|
| ivory paper | `#f7f1e7` | page ground |
| deep ivory | `#efe6d8` | alternate section ground |
| powder blue | `#b9d0e6` | silk, drapery |
| mist blue | `#8fb0d0` | secondary lines |
| slate ink | `#34506f` | primary text on ivory |
| champagne gold | `#b8996a` | hairlines, seal |
| pearl | `#ece3d4` | highlights |
| rose-blush (accent, minimal) | `#d9b9ae` | tiny accents, hearts |

Light theme throughout. The closing returns to a darker dusk blue only inside its scene, never as a page block.

## 4. Typography

- Display: **Bodoni Moda** (high-contrast didone, fashion-stationery feel), light weights, wide tracking for small caps.
- Script: **Pinyon Script** for accents ("we are getting married", labels).
- Body: **EB Garamond**.

## 5. Placement and safety rules

- Swans are decorative, never cropped through a face of text; always on edges or scene backdrops.
- Never put a seal or crest under a button or on the text column's centre line without padding.
- Cards are CSS panels with separable pieces (crest, corners), never fixed-size raster frames, so long names and any number of events fit.

# Swan Lace — Reference Analysis

Reference: https://www.thedigitalyes.com/demo/maison-des-cygnes (interactive demo, inspected live at 390×844 through Playwright; screenshots taken at the cover, after tap, and down the full scroll). The reference is a **style and structure** source only. No reference image, video or audio is copied into this repo; every asset below is regenerated.

## What the reference does

| Beat | Observation |
|---|---|
| Cover | Full-bleed diamond-quilted powder-blue silk flap with a scalloped lace edge, ivory paper below, ivory wax seal with monogram and a pale blue silk tassel hanging from it. "Tap to open" in tiny tracked caps at the bottom. |
| Open | Seal and tassel shake, film plays: curtains with lace trim part in the middle, revealing ivory. Final frame: pale blue drapes with a lace-edged ruffled valance and floral lace down each leading edge; swans are embroidered into the valance. |
| Names | Centered on ivory/peach paper in thin condensed didone ("Dominika / AND / Aleksander"), a script line above ("We are getting married"), date in script, venue in tiny caps. |
| Body | One long column of ivory paper: welcome, save the date + countdown, venue, programme timeline, dress code with colour swatches, accommodation, transport, gifts, RSVP. Headings alternate didone and a script sub-heading. |
| Finish | A closing with the blue drapes returning, sign-off in didone. |
| Fonts | Bodoni Moda, Sacramento (script), EB Garamond, Arimo. |
| Mood | Hushed, tactile, "paper and silk". No gold glitter; gold is only a hairline. |

## What we take (style language)

- **Rendering language:** soft studio light, macro-textured silk and lace, pale blue + ivory + champagne, very low contrast, no hard black.
- **Gesture:** closed envelope → seal → curtains part → names on paper. We rebuild this with GSAP over our own generated art: seal and tassel (separate transparent piece, so the tassel can sway), a closed-envelope plate, and a closed curtain plate split into two halves that slide apart.
- **Composition:** single centred column, large breathing room, thin type.

## What we do differently (so it is not a copy)

- Our own seal emblem (swan pair forming a heart, no monogram text).
- Our own section system: lace-scalloped cards with a swan crest, a pearl-rail countdown with cameo plaques, an event swag with forget-me-not corners, drape-framed RSVP, a lakeside closing scene.
- Light theme in all sections, but each section has a different composition and divider.

## Asset audit (generated, `assets/generated/`)

| Asset | Section | Opaque? | Aspect | Role |
|---|---|---|---|---|
| `opening-envelope.jpg` | Opening | opaque | 9:16 | Closed envelope plate: quilted blue flap, lace edge, ivory paper, quiet lower band |
| `opening-curtains.jpg` | Opening | opaque | 9:16 | Closed lace-trimmed drapes; split in halves and slid apart |
| `seal-tassel.webp` | Opening | transparent | ~1:2 | Wax seal + silk tassel, swaying |
| `valance-swans.webp` | Opening / Couple top edge | transparent | wide | Lace-ruffled valance with swan pair: Couple's top-edge signature piece |
| `family-crest.webp` | Couple | transparent | ~1.4:1 | Swan cameo crest perched on each family card |
| `family-corner.webp` | Couple | transparent | 1:1 | Lace + forget-me-not corner, mirrored with CSS |
| `event-swag.webp` | Celebrations | transparent | wide | Pearl and lace swag with bow, overhangs each event card |
| `event-corner.webp` | Celebrations | transparent | 1:1 | Hydrangea sprig corner, mirrored |
| `rsvp-drape.webp` | RSVP | transparent | tall | Curtain edge with tassel tie-back, mirrored left and right |
| `rsvp-header.webp` | RSVP | transparent | wide | Letter with feather quill, ribbon and seal |
| `countdown-lake.jpg` | Countdown | opaque | 3:4 | Misty lake at blue hour, willow, two swans |
| `closing-terrace.jpg` | Closing | opaque | 9:16 | Terrace under drapes looking over the lake; quiet sky band for text |

## Placement notes (measured at 390×844, filled in after generation)

See `config` / `opening.css` / `closing.css` comments for the measured bands.

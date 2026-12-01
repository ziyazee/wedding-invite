/* Kerala Nikah — page layout. The Opening is fixed first and configured separately.
   Reorder, remove or add a section by editing one line of `layout`.
   Every section places its own painted artwork: text always sits in a quiet band. */

import type { GoldenConfig, MediaSpec } from '../core'
import openingSrc from '../assets/generated/opening-near.webp'

export const openingImage: MediaSpec = {
  type: 'image',
  src: openingSrc,
  alt: 'A carved teak window opening onto a Malabar backwater at golden hour, framed by coconut palms',
  position: '50% 50%',
}

export const goldenConfig: GoldenConfig = {
  seed: 20271218,
  /* Image opening: no gate, slow push, names reveal once the painting has landed. */
  opening: { media: openingImage },
  layout: [
    { section: 'couple' },
    { section: 'countdown' },
    { section: 'celebrations' },
    { section: 'rsvp' },
    { section: 'closing' },
  ],
}

/* Botanical — page layout. The Opening is fixed first and configured separately.
   No user media: the Opening is a painted stationery plate and every other section
   places its own generated artwork. Reorder or remove a section by editing one line. */

import type { GoldenConfig, MediaSpec } from '../core'
import openingSrc from '../assets/generated/opening-botanical-plate.jpg'

export const openingImage: MediaSpec = {
  type: 'image',
  src: openingSrc,
  alt: 'An ivory cotton card rising from an envelope sealed with a gold olive-leaf wax seal, framed by gypsophila and sage linen',
  position: '50% 50%',
}

export const goldenConfig: GoldenConfig = {
  seed: 20271218,
  opening: { media: openingImage },
  layout: [
    { section: 'couple' },
    { section: 'countdown' },
    { section: 'celebrations' },
    { section: 'rsvp' },
    { section: 'closing' },
  ],
}

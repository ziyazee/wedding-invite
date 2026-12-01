/* Royal Hindu — page layout. The Opening is fixed first and configured separately.
   Reorder, remove or add a section by editing one line of `layout`.
   Every section composes its own painted planes (no host media), so text always sits in a quiet band. */

import type { GoldenConfig, MediaSpec } from '../core'
import openingSrc from '../assets/generated/opening-far-sarovar.jpg'

export const openingImage: MediaSpec = {
  type: 'image',
  src: openingSrc,
  alt: 'A carved sandstone torana opening onto a lotus sarovar and palace ghats at godhuli, with a garlanded wedding mandapa',
  position: '50% 50%',
}

export const goldenConfig: GoldenConfig = {
  seed: 20270212,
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

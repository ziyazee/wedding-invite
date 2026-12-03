/* Swan Lace — page layout. The Opening is fixed first and configured separately.
   Reorder, remove or add a section by editing one line of `layout`.
   Every section brings its own generated artwork, so no section media is configured here. */

import type { GoldenConfig, MediaSpec } from '../core'
import envelope from '../assets/generated/opening-envelope.jpg'

/** Opening plate: the closed envelope. The seal, curtains and valance are drawn by the Opening itself. */
export const openingImage: MediaSpec = {
  type: 'image',
  src: envelope,
  alt: 'A powder-blue quilted envelope with a lace-trimmed flap',
  position: '50% 0%',
}

export const swanLaceConfig: GoldenConfig = {
  seed: 20270619,
  opening: { media: openingImage },
  music: { src: '/audios/general/bloom-wedding.mp3', startAt: 0, volume: 0.32 },
  layout: [
    { section: 'couple' },
    { section: 'countdown' },
    { section: 'celebrations' },
    { section: 'rsvp' },
    { section: 'closing' },
  ],
}

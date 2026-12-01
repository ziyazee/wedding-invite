/* Sage Garden Nikah — page layout. The Opening is fixed first and configured separately.
   Reorder, remove or add a section by editing one line of `layout`. */

import type { GoldenConfig, MediaSpec } from '../core'
import musicSrc from '../assets/music.mp3'
import porticoSrc from '../assets/generated/opening-portico-scene.jpg'
import chaharbaghSrc from '../assets/generated/countdown-chaharbagh-bg.jpg'
import pavilionSrc from '../assets/generated/venue-pavilion-banner.jpg'
import rillSrc from '../assets/generated/closing-rill-scene.jpg'

const PORTICO_ALT = 'A sunlit ivory niche between carved sage jali pilasters, white orchids and star-relief limestone plinths'

export const openingImage: MediaSpec = {
  type: 'image',
  src: porticoSrc,
  alt: PORTICO_ALT,
  position: '50% 30%',
}

/* No opening film for this design; ?opening=video falls back to the same still. */
export const openingVideo: MediaSpec = openingImage

export const sgnConfig: GoldenConfig = {
  seed: 20271226,
  opening: { media: openingImage },
  music: { src: musicSrc, startAt: 0, volume: 0.35 },
  layout: [
    {
      section: 'countdown',
      media: {
        type: 'image',
        src: chaharbaghSrc,
        slot: 'background',
        overlay: 'none',
        position: '50% 100%',
        alt: 'A sunken garden court with an eight-point star fountain and olive parterres',
      },
    },
    { section: 'couple' },
    { section: 'verse' },
    { section: 'celebrations' },
    {
      section: 'venue',
      media: {
        type: 'image',
        src: pavilionSrc,
        slot: 'banner',
        overlay: 'none',
        aspect: '16 / 10',
        alt: 'A sage-latticed garden pavilion with cusped arches, sheer drapes and urns of white orchids',
      },
    },
    { section: 'programme' },
    { section: 'rsvp' },
    {
      section: 'closing',
      media: {
        type: 'image',
        src: rillSrc,
        slot: 'background',
        overlay: 'none',
        position: '50% 0%',
        alt: 'A golden-hour garden seen through a cusped arch, a long water rill lined with urns of white roses',
      },
    },
  ],
}

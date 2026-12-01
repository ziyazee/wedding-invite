/* Muslim Wed — page layout. The Opening is fixed first and configured separately.
   Reorder, remove or add a section by editing one line of `layout`. */

import type { GoldenConfig, MediaSpec } from '../core'
import openingSrc from '../assets/opening.mp4'
import posterSrc from '../assets/opening-poster.jpg'
import musicSrc from '../assets/music.mp3'
import salonSrc from '../assets/generated/countdown-salon-bg.jpg'
import aisleSrc from '../assets/generated/closing-aisle-scene.jpg'

const OPENING_ALT = 'A marble palace entrance with ivory drapes, white roses and a candle chandelier on a sage fresco wall'

export const openingVideo: MediaSpec = {
  type: 'video',
  src: openingSrc,
  poster: posterSrc,
  alt: OPENING_ALT,
  position: '50% 50%',
}

export const openingImage: MediaSpec = {
  type: 'image',
  src: posterSrc,
  alt: OPENING_ALT,
  position: '50% 50%',
}

export const goldenConfig: GoldenConfig = {
  seed: 20270220,
  /* Music is the opening film's own audio track (the film plays muted), 10s, looped. */
  opening: { media: openingVideo, options: { revealAtSec: 5.8 } },
  music: { src: musicSrc, volume: 0.4 },
  layout: [
    { section: 'couple' },
    {
      section: 'countdown',
      media: {
        type: 'image',
        src: salonSrc,
        slot: 'background',
        overlay: 'none',
        position: '50% 100%',
        alt: 'A draped marble archway with white roses and a crystal chandelier against a sage wall',
      },
    },
    { section: 'celebrations' },
    { section: 'rsvp' },
    {
      section: 'closing',
      media: {
        type: 'image',
        src: aisleSrc,
        slot: 'background',
        overlay: 'none',
        position: '50% 100%',
        alt: 'A rose-lined marble aisle leading through silk drapes to a glowing arched doorway',
      },
    },
  ],
}

/* Kerala Dawn — page layout. The Opening is fixed first and configured separately.
   Every section places its own painted artwork inside measured quiet bands. */

import type { GoldenConfig, MediaSpec } from '../core'
import posterSrc from '../assets/opening-poster.jpg'
import litSrc from '../assets/opening-lit.jpg'
import kulamSrc from '../assets/generated/countdown-kulam-predawn.jpg'
import dawnBackwaterSrc from '../assets/generated/closing-dawn-backwater.jpg'

export const openingVideo: MediaSpec = {
  type: 'video',
  src: '/templates/kerala-dawn/kerala.mp4',
  poster: posterSrc,
  alt: 'A riverside Kerala temple and wooden mandapam at pre-dawn night as golden brass oil lamps kindle one by one across the water',
  position: '50% 50%',
}

export const openingImage: MediaSpec = {
  type: 'image',
  src: litSrc,
  alt: 'A riverside Kerala temple and lamp-lit wooden mandapam reflected in calm emerald paddy waters',
  position: '50% 50%',
}

export const goldenConfig: GoldenConfig = {
  seed: 20270215,
  /* Video opening: tap kindles the film and starts the music; names materialize as the mandapam lamps bloom. */
  opening: { media: openingVideo, options: { revealAtSec: 5.8 } },
  music: { src: '/templates/kerala/assets/music.mp3', volume: 0.45, startAt: 2 },
  layout: [
    { section: 'couple' },
    {
      section: 'countdown',
      media: {
        type: 'image',
        src: kulamSrc,
        slot: 'background',
        overlay: 'none',
        position: '50% 100%',
        alt: 'A pre-dawn Kerala temple pond with floating pink thamara lotuses and lit brass nilavilakku lamps on laterite steps',
      },
    },
    { section: 'celebrations' },
    { section: 'rsvp' },
    {
      section: 'closing',
      media: {
        type: 'image',
        src: dawnBackwaterSrc,
        slot: 'background',
        overlay: 'none',
        position: '50% 50%',
        alt: 'Golden morning sunrise over Kerala emerald rice paddies and winding backwaters framed by jasmine garlands and a lit nilavilakku',
      },
    },
  ],
}

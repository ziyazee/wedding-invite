/* Emerald Parchment — page layout. The Opening keeps the original film (served from the live
   template's public folder, read-only); the sheet it unrolls carries only the names and date.
   Every later section is the lantern-night redesign; their scenes live in assets/generated. */

import type { GoldenConfig, MediaSpec } from '../core'
import openStill from '../assets/opening-open.webp'

const FILM = '/templates/emerald-parchment'

export const openingVideo: MediaSpec = {
  type: 'video',
  src: `${FILM}/intro.mp4`,
  poster: `${FILM}/intro.webp`,
  alt: 'A scroll on emerald velvet unrolls into an open sheet',
  position: '50% 50%',
}

/** The opened sheet (last frame): used for ?opening=image, reduced motion and video failure. */
export const openingImage: MediaSpec = {
  type: 'image',
  src: openStill,
  alt: 'An open sheet on emerald velvet',
  position: '50% 50%',
}

export const goldenConfig: GoldenConfig = {
  seed: 20271027,
  opening: { media: openingVideo, options: { revealAtSec: 2.45, still: openStill } },
  music: { src: '/audios/music.mp3', startAt: 0, volume: 0.4 },
  layout: [
    { section: 'couple' },
    { section: 'countdown' },
    { section: 'celebrations' },
    { section: 'rsvp' },
    { section: 'closing' },
  ],
}

/* Santorini Blue — page layout. The Opening is fixed first and configured separately.
   The Opening is an image with a tap gate (blue door cover -> caldera vista). */

import type { GoldenConfig, MediaSpec } from '../core'
import openingScene from '../assets/generated/opening-caldera-scene.jpg'
import countdownScene from '../assets/generated/countdown-steps-scene.jpg'
import closingScene from '../assets/generated/closing-terrace-scene.jpg'

export const openingImage: MediaSpec = {
  type: 'image',
  src: openingScene,
  alt: 'A whitewashed cliffside village with blue domes above the Aegean sea',
  position: '50% 50%',
}

export const santoriniConfig: GoldenConfig = {
  seed: 20271117,
  opening: { media: openingImage, options: { gate: 'tap' } },
  music: { src: '/audios/general/bloom-wedding.mp3', startAt: 0, volume: 0.35 },
  layout: [
    { section: 'couple' },
    { section: 'countdown', options: { scene: countdownScene } },
    { section: 'celebrations' },
    { section: 'rsvp' },
    { section: 'closing', options: { scene: closingScene } },
  ],
}

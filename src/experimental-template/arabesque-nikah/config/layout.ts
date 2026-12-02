import type { GoldenConfig } from '../core'

export const layout: GoldenConfig = {
  seed: 20270213,
  opening: {
    media: {
      type: 'image',
      src: new URL('../assets/generated/opening-courtyard.webp', import.meta.url).href,
      alt: 'A lamplit courtyard garden at blue hour',
      position: '50% 50%',
      overlay: 'none',
    },
  },
  layout: [
    { section: 'couple' },
    { section: 'countdown' },
    { section: 'celebrations' },
    { section: 'rsvp' },
    { section: 'closing' },
  ],
}

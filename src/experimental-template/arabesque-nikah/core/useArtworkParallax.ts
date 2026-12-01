import type { RefObject } from 'react'
import { gsap, useGSAP } from './gsap'

type ArtworkLayer = {
  selector: string
  from: number
  to: number
  card?: string
}

// The card itself drives its ornaments, including on invitations with many events.
const layersBySection: Record<string, ArtworkLayer[]> = {
  couple: [
    { selector: '.an-house__valance', from: 0, to: -42 },
    { selector: '.an-household__crest', from: 12, to: -14, card: '.an-household' },
  ],
  countdown: [
    { selector: '.an-countdown', from: -26, to: 26 },
  ],
  celebrations: [
    { selector: '.an-feast__motif', from: 9, to: -9, card: '.an-feast' },
    { selector: '.an-feast__garland', from: 7, to: -13, card: '.an-feast' },
  ],
  rsvp: [
    { selector: '.an-reply__vessel', from: 12, to: -32 },
  ],
}

export function useArtworkParallax(
  root: RefObject<HTMLDivElement | null>,
  section: string,
  reducedMotion: boolean,
) {
  useGSAP(() => {
    const host = root.current
    if (reducedMotion || !host) return
    for (const layer of layersBySection[section] ?? []) {
      for (const artwork of host.querySelectorAll<HTMLElement>(layer.selector)) {
        gsap.fromTo(artwork, { '--an-depth-y': `${layer.from}px` }, {
          '--an-depth-y': `${layer.to}px`,
          ease: 'none',
          scrollTrigger: {
            trigger: layer.card ? artwork.closest(layer.card) ?? host : host,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }
  }, { scope: root, dependencies: [section, reducedMotion], revertOnUpdate: true })
}

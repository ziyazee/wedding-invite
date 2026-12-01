/* Kerala Nikah — vector particle sprites. Inline SVG, tinted with currentColor, no image assets.
   Every sprite is a Malabar subject: mulla jasmine, mullamottu bud, cardamom, khatam star, betel leaf,
   coconut frond, lantern glow, pepper. No flame sprites: light here comes from hung lanterns, not lamps. */

import type { SpriteKind } from '../contract'

export function Sprite({ kind }: { kind: SpriteKind }) {
  switch (kind) {
    case 'sparkle':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0 C12.8 7.2 16.8 11.2 24 12 C16.8 12.8 12.8 16.8 12 24 C11.2 16.8 7.2 12.8 0 12 C7.2 11.2 11.2 7.2 12 0Z" fill="currentColor" />
        </svg>
      )
    case 'petal':
      return (
        <svg viewBox="0 0 24 32" aria-hidden="true">
          <path d="M12 1 C20 8 22 20 12 31 C2 20 4 8 12 1Z" fill="currentColor" />
          <path d="M12 6 C12.6 14 12.4 22 12 28" stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" fill="none" />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 24 32" aria-hidden="true">
          <path d="M12 1 C23 10 21 25 12 31 C3 25 1 10 12 1Z" fill="currentColor" />
          <path d="M12 4 L12 30 M12 12 L7 8 M12 18 L17 13 M12 24 L8 21" stroke="rgba(0,0,0,0.22)" strokeWidth="0.8" fill="none" />
        </svg>
      )
    case 'ember':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <defs>
            <radialGradient id="kn-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#kn-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="kn-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#kn-firefly-g)" />
        </svg>
      )
    case 'mulla':
      /* Mulla (Jasminum sambac): five rounded petals around a small gold heart. */
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <g fill="currentColor">
            <ellipse cx="12" cy="5.2" rx="3.6" ry="5" />
            <ellipse cx="18.5" cy="10" rx="3.6" ry="5" transform="rotate(72 18.5 10)" />
            <ellipse cx="16" cy="17.6" rx="3.6" ry="5" transform="rotate(144 16 17.6)" />
            <ellipse cx="8" cy="17.6" rx="3.6" ry="5" transform="rotate(216 8 17.6)" />
            <ellipse cx="5.5" cy="10" rx="3.6" ry="5" transform="rotate(288 5.5 10)" />
          </g>
          <circle cx="12" cy="12" r="2" fill="rgba(200,155,60,0.85)" />
        </svg>
      )
    case 'bud':
      /* Mullamottu: a tight jasmine bud with its calyx, the shape of the gold necklace beads. */
      return (
        <svg viewBox="0 0 14 30" aria-hidden="true">
          <path d="M7 1 C11 7 12 15 7 24 C2 15 3 7 7 1Z" fill="currentColor" />
          <path d="M3 22 C4 26 6 28 7 29 C8 28 10 26 11 22 C9 24 5 24 3 22Z" fill="currentColor" opacity="0.7" />
          <path d="M7 4 V22" stroke="rgba(0,0,0,0.12)" strokeWidth="0.7" fill="none" />
        </svg>
      )
    case 'cardamom':
      /* Elakkai: a ridged green pod with a short stalk. */
      return (
        <svg viewBox="0 0 16 28" aria-hidden="true">
          <path d="M8 1 V5" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <path d="M8 4 C14 9 14 20 8 27 C2 20 2 9 8 4Z" fill="currentColor" />
          <path d="M8 6 V25 M5 9 C4 14 5 19 7 24 M11 9 C12 14 11 19 9 24" stroke="rgba(0,0,0,0.22)" strokeWidth="0.7" fill="none" />
        </svg>
      )
    case 'khatam':
      /* Khatam: eight-point star from two squares set 45 degrees apart, the timber lattice unit. */
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1 L15.2 8.8 L23 12 L15.2 15.2 L12 23 L8.8 15.2 L1 12 L8.8 8.8Z" fill="currentColor" fillRule="evenodd" />
          <path d="M12 7 L14 10 L17 12 L14 14 L12 17 L10 14 L7 12 L10 10Z" fill="rgba(255,253,248,0.55)" />
        </svg>
      )
    case 'betel':
      /* Vettila: a heart-shaped betel leaf with a pale midrib. */
      return (
        <svg viewBox="0 0 24 28" aria-hidden="true">
          <path d="M12 27 C2 20 0 11 5 5 C8 2 11 4 12 7 C13 4 16 2 19 5 C24 11 22 20 12 27Z" fill="currentColor" />
          <path d="M12 26 V9 M12 18 L6 12 M12 18 L18 12" stroke="rgba(255,253,248,0.45)" strokeWidth="0.8" fill="none" />
        </svg>
      )
    case 'frond':
      /* Thengu: a single coconut leaflet, long and narrow, split down the spine. */
      return (
        <svg viewBox="0 0 10 40" aria-hidden="true">
          <path d="M5 1 C9 10 9 28 5 39 C1 28 1 10 5 1Z" fill="currentColor" />
          <path d="M5 3 V37" stroke="rgba(0,0,0,0.25)" strokeWidth="0.7" fill="none" />
        </svg>
      )
    case 'pepper':
      /* Kurumulaku: a short spike of black pepper berries. */
      return (
        <svg viewBox="0 0 16 34" aria-hidden="true">
          <path d="M8 1 C9 10 7 20 8 33" stroke="currentColor" strokeWidth="1" fill="none" />
          <g fill="currentColor">
            <circle cx="5.2" cy="9" r="2.4" />
            <circle cx="10.8" cy="12" r="2.4" />
            <circle cx="5.4" cy="16.5" r="2.4" />
            <circle cx="10.6" cy="21" r="2.4" />
            <circle cx="5.6" cy="25" r="2.4" />
            <circle cx="9.6" cy="29" r="2.2" />
          </g>
        </svg>
      )
    case 'glow':
      /* A warm lantern mote: honey at the heart, fading to nothing. Not a flame. */
      return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <defs>
            <radialGradient id="kn-glow-g">
              <stop offset="0" stopColor="#FFF3D0" stopOpacity="1" />
              <stop offset="0.3" stopColor="currentColor" stopOpacity="0.85" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="10" cy="10" r="10" fill="url(#kn-glow-g)" />
        </svg>
      )
    case 'mote':
    default:
      return (
        <svg viewBox="0 0 8 8" aria-hidden="true">
          <circle cx="4" cy="4" r="3" fill="currentColor" />
        </svg>
      )
  }
}

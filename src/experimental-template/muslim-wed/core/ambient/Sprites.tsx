/* Golden — vector particle sprites. Inline SVG, tinted with currentColor, no image assets. */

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
            <radialGradient id="mw-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#mw-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="mw-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#mw-firefly-g)" />
        </svg>
      )
    case 'mogra': // a closed Arabian jasmine bud on its green calyx
      return (
        <svg viewBox="0 0 16 28" aria-hidden="true">
          <path d="M8 1 C12.5 5 13 12 8 18 C3 12 3.5 5 8 1Z" fill="currentColor" stroke="rgba(90,67,24,0.38)" strokeWidth="0.7" />
          <path d="M8 4 C9.6 8 9.4 12 8 16" stroke="rgba(90,67,24,0.22)" strokeWidth="0.6" fill="none" />
          <path d="M4.6 18.5 C6 17 10 17 11.4 18.5 C10 20 6 20 4.6 18.5Z" fill="#6f7a5c" />
          <path d="M8 19.5 V27" stroke="#6f7a5c" strokeWidth="0.9" strokeLinecap="round" />
        </svg>
      )
    case 'gulab': // a damask rose petal, cupped, with a darker heel
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22 C4 20 1.5 13 3 7 C5 3 9 2 12 4.5 C15 2 19 3 21 7 C22.5 13 20 20 12 22Z" fill="currentColor" />
          <path d="M12 22 C9 18 8.5 13 9.5 9" stroke="rgba(90,40,30,0.2)" strokeWidth="0.8" fill="none" />
          <path d="M12 22 C10.5 20.5 10.5 18.5 12 17.5 C13.5 18.5 13.5 20.5 12 22Z" fill="rgba(120,50,40,0.22)" />
        </svg>
      )
    case 'crystal': // a faceted chandelier prism drop, as in the Opening film's chandelier
      return (
        <svg viewBox="0 0 16 24" aria-hidden="true">
          <path d="M8 1 L13 9 L8 23 L3 9Z" fill="currentColor" opacity="0.35" />
          <path d="M8 1 L13 9 L8 23 L3 9Z M3 9 H13 M8 1 V23" fill="none" stroke="currentColor" strokeWidth="0.7" strokeLinejoin="round" />
          <path d="M5.5 9 L8 4 L10.5 9" fill="#fff" opacity="0.55" />
        </svg>
      )
    case 'mukaish': // flattened metal-wire glint: a tiny lozenge with a hairline cross
      return (
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M6 1.5 L8.2 6 L6 10.5 L3.8 6Z" fill="currentColor" />
          <path d="M6 0 V12 M0 6 H12" stroke="currentColor" strokeWidth="0.4" opacity="0.6" />
        </svg>
      )
    case 'pearl': // a Basra pearl with its lustre
      return (
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <circle cx="6" cy="6" r="5" fill="currentColor" stroke="rgba(90,67,24,0.3)" strokeWidth="0.6" />
          <ellipse cx="4.4" cy="4.2" rx="1.6" ry="1.1" fill="#fffdf7" opacity="0.9" />
          <path d="M3 8.6 C4.6 9.8 7.6 9.8 9 8" stroke="rgba(158,123,56,0.35)" strokeWidth="0.6" fill="none" />
        </svg>
      )
    case 'shama': // a still shama flame with its warm halo
      return (
        <svg viewBox="0 0 20 28" aria-hidden="true">
          <defs>
            <radialGradient id="mw-shama-halo">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="10" cy="15" r="10" fill="url(#mw-shama-halo)" />
          <path d="M10 5 C13 10 13.5 14 10 19 C6.5 14 7 10 10 5Z" fill="currentColor" />
          <path d="M10 11 C11.2 13 11.2 15 10 17 C8.8 15 8.8 13 10 11Z" fill="#fffaf0" />
        </svg>
      )
    case 'mist': // a rosewater droplet from the gulabpash
      return (
        <svg viewBox="0 0 12 16" aria-hidden="true">
          <path d="M6 1 C8.8 5.5 10.5 8 10.5 10.5 a4.5 4.5 0 0 1 -9 0 C1.5 8 3.2 5.5 6 1Z" fill="currentColor" opacity="0.75" />
          <path d="M4 10 C4 11.6 5 12.8 6.4 13" stroke="#fffdf7" strokeWidth="0.8" fill="none" strokeLinecap="round" />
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

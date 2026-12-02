/* Royal Hindu — vector particle sprites. Inline SVG, tinted with currentColor, no image assets. */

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
            <radialGradient id="rh-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#rh-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="rh-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#rh-firefly-g)" />
        </svg>
      )
    /* Diya flame: a teardrop with a hot core and a soft halo. */
    case 'diya-mote':
      return (
        <svg viewBox="0 0 20 28" aria-hidden="true">
          <defs>
            <radialGradient id="rh-diya-g" cx="0.5" cy="0.62" r="0.5">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="10" cy="17" r="10" fill="url(#rh-diya-g)" />
          <path d="M10 3 C13.5 9 15 13 15 16.5 C15 19.6 12.8 22 10 22 C7.2 22 5 19.6 5 16.5 C5 13 6.5 9 10 3Z" fill="currentColor" />
          <path d="M10 11 C11.6 14 12.2 15.6 12.2 17 C12.2 18.4 11.2 19.4 10 19.4 C8.8 19.4 7.8 18.4 7.8 17 C7.8 15.6 8.4 14 10 11Z" fill="#FFF6D8" opacity="0.85" />
        </svg>
      )
    /* Lotus petal: pointed tip, broad belly, a pale heart and two veins. */
    case 'padma-petal':
      return (
        <svg viewBox="0 0 22 34" aria-hidden="true">
          <path d="M11 1 C15 6 21 14 20 22 C19.2 28.5 15.4 33 11 33 C6.6 33 2.8 28.5 2 22 C1 14 7 6 11 1Z" fill="currentColor" />
          <path d="M11 12 C14 16 15.4 21 14.6 25.6 C14 29 12.6 31 11 31 C9.4 31 8 29 7.4 25.6 C6.6 21 8 16 11 12Z" fill="#FFF3F0" opacity="0.32" />
          <path d="M11 5 C11.4 14 11.4 24 11 31 M11 18 C9 21 7.6 24 7 27 M11 18 C13 21 14.4 24 15 27" stroke="rgba(90,20,30,0.22)" strokeWidth="0.7" fill="none" />
        </svg>
      )
    /* Mogra bud: a closed jasmine bud on a short green calyx. */
    case 'mogra-bud':
      return (
        <svg viewBox="0 0 16 30" aria-hidden="true">
          <path d="M8 1 C12.4 4 13.4 10 12.6 15 C12 18.6 10.4 21 8 21 C5.6 21 4 18.6 3.4 15 C2.6 10 3.6 4 8 1Z" fill="currentColor" />
          <path d="M8 3 C7.4 8 7.4 14 8 20" stroke="rgba(120,90,40,0.2)" strokeWidth="0.7" fill="none" />
          <path d="M4.6 19.4 C6 22.6 7 23.6 8 23.6 C9 23.6 10 22.6 11.4 19.4 C10.2 20.6 9 21 8 21 C7 21 5.8 20.6 4.6 19.4Z" fill="#5E7F3A" />
          <path d="M8 23.6 C8 25.6 7.8 27.6 7.2 29.4" stroke="#5E7F3A" strokeWidth="1.1" strokeLinecap="round" fill="none" />
        </svg>
      )
    /* Marigold petal: a ruffled fan, scalloped at the outer edge. */
    case 'gainda-petal':
      return (
        <svg viewBox="0 0 26 26" aria-hidden="true">
          <path d="M13 25 C8 20 3 15 2.4 9.4 C3.8 8 5 8.6 5.8 7.2 C6.6 5.4 8 3.6 9.8 4.2 C11 2.4 12 2 13 2 C14 2 15 2.4 16.2 4.2 C18 3.6 19.4 5.4 20.2 7.2 C21 8.6 22.2 8 23.6 9.4 C23 15 18 20 13 25Z" fill="currentColor" />
          <path d="M13 23 V7 M13 20 L8 10 M13 20 L18 10" stroke="rgba(120,40,0,0.22)" strokeWidth="0.7" fill="none" />
        </svg>
      )
    /* Akshat: a single grain of turmeric rice catching the lamp light. */
    case 'akshat-spark':
      return (
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <ellipse cx="10" cy="10" rx="3" ry="6.4" transform="rotate(28 10 10)" fill="currentColor" />
          <ellipse cx="9" cy="8" rx="0.9" ry="2.6" transform="rotate(28 9 8)" fill="#FFF6D8" opacity="0.7" />
          <path d="M16.5 2 L17 3.6 L18.6 4 L17 4.4 L16.5 6 L16 4.4 L14.4 4 L16 3.6Z" fill="#FFF6D8" opacity="0.9" />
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

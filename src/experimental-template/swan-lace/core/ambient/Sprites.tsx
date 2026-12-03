/* Swan Lace — vector particle sprites. Inline SVG, tinted with currentColor, no image assets. */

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
            <radialGradient id="sw-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#sw-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="sw-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#sw-firefly-g)" />
        </svg>
      )
    case 'feather':
      return (
        <svg viewBox="0 0 16 44" aria-hidden="true">
          <path d="M8 1 C15 9 15 26 8 43 C1 26 1 9 8 1Z" fill="currentColor" fillOpacity="0.88" />
          <path d="M8 4 C8.4 16 8.2 30 7.6 43" stroke="rgba(255,255,255,0.75)" strokeWidth="0.7" fill="none" />
          <path d="M8 10 L3.2 15 M8 15 L2.6 21 M8 21 L2.8 27 M8 27 L3.6 32 M8 10 L12.8 15 M8 15 L13.4 21 M8 21 L13.2 27 M8 27 L12.4 32" stroke="rgba(255,255,255,0.45)" strokeWidth="0.5" fill="none" />
        </svg>
      )
    case 'pearl':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <defs>
            <radialGradient id="sw-pearl-g" cx="0.36" cy="0.32" r="0.8">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.45" stopColor="currentColor" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0.55" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="7" fill="url(#sw-pearl-g)" />
          <circle cx="5.6" cy="5.2" r="1.5" fill="#fff" fillOpacity="0.85" />
        </svg>
      )
    case 'forgetmenot':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <g fill="currentColor">
            <circle cx="12" cy="5.4" r="4.4" />
            <circle cx="18.3" cy="10" r="4.4" />
            <circle cx="15.9" cy="17.4" r="4.4" />
            <circle cx="8.1" cy="17.4" r="4.4" />
            <circle cx="5.7" cy="10" r="4.4" />
          </g>
          <circle cx="12" cy="12" r="2.6" fill="#fff6dc" />
          <circle cx="12" cy="12" r="1.1" fill="#d9b25a" />
        </svg>
      )
    case 'floret':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <g fill="currentColor">
            <path d="M12 12 C8 8 8 2 12 1 C16 2 16 8 12 12Z" />
            <path d="M12 12 C16 8 22 8 23 12 C22 16 16 16 12 12Z" />
            <path d="M12 12 C16 16 16 22 12 23 C8 22 8 16 12 12Z" />
            <path d="M12 12 C8 16 2 16 1 12 C2 8 8 8 12 12Z" />
          </g>
          <circle cx="12" cy="12" r="1.8" fill="#ffffff" fillOpacity="0.9" />
        </svg>
      )
    case 'ripple':
      return (
        <svg viewBox="0 0 40 16" aria-hidden="true">
          <ellipse cx="20" cy="8" rx="19" ry="6.5" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <ellipse cx="20" cy="8" rx="12.5" ry="4.2" fill="none" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.7" />
          <ellipse cx="20" cy="8" rx="6" ry="2" fill="none" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.5" />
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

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
            <radialGradient id="bt-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#bt-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="bt-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#bt-firefly-g)" />
        </svg>
      )
    case 'gypsophila': // a baby's-breath spray: three florets on a hair-fine stem
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 23 C12 18 11 15 8 11 M12 18 C13 15 15 12 17 10 M11 15 C11 12 12 9 12.5 6" stroke="rgba(94,74,36,0.45)" strokeWidth="0.7" fill="none" />
          <g fill="currentColor" stroke="rgba(94,74,36,0.35)" strokeWidth="0.4">
            <circle cx="8" cy="9" r="2.3" />
            <circle cx="9.6" cy="8" r="1.6" />
            <circle cx="17.5" cy="8.6" r="2.4" />
            <circle cx="12.6" cy="4.4" r="2.6" />
            <circle cx="14.4" cy="3.6" r="1.5" />
          </g>
          <g fill="rgba(156,128,72,0.75)">
            <circle cx="8" cy="9" r="0.6" />
            <circle cx="17.5" cy="8.6" r="0.6" />
            <circle cx="12.6" cy="4.4" r="0.7" />
          </g>
        </svg>
      )
    case 'olive-leaf': // slender lanceolate leaf, silvered underside on one half
      return (
        <svg viewBox="0 0 12 36" aria-hidden="true">
          <path d="M6 1 C10 9 10.4 24 6 35 C1.6 24 2 9 6 1Z" fill="currentColor" />
          <path d="M6 1 C10 9 10.4 24 6 35 Z" fill="rgba(250,247,240,0.22)" />
          <path d="M6 3 C6.3 14 6.2 25 6 34" stroke="rgba(40,36,18,0.32)" strokeWidth="0.55" fill="none" />
        </svg>
      )
    case 'pressed-petal': // a flattened garden-rose petal with a folded lip and faint veins
      return (
        <svg viewBox="0 0 28 24" aria-hidden="true">
          <path d="M3 18 C1 10 7 2 15 2 C23 2 28 9 25 16 C22 22 9 24 3 18Z" fill="currentColor" />
          <path d="M5 17 C10 19 18 19 24 15" stroke="rgba(120,80,50,0.28)" strokeWidth="0.7" fill="none" />
          <path d="M14 21 C13 15 13 9 15 4 M14 14 C10 11 8 9 7 7 M15 13 C19 10 21 8 22 7" stroke="rgba(120,80,50,0.18)" strokeWidth="0.5" fill="none" />
        </svg>
      )
    case 'pollen': // warm gold pollen grain with a bright core
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <defs>
            <radialGradient id="bt-pollen-g">
              <stop offset="0" stopColor="#FFF6DA" stopOpacity="1" />
              <stop offset="0.3" stopColor="currentColor" stopOpacity="0.85" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#bt-pollen-g)" />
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

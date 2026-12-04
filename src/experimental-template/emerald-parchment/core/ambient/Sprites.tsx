/* Emerald Parchment — vector particle sprites. Inline SVG, tinted with currentColor, no image assets.
   The golden set stays available; the template's own sprites follow the lantern-night vocabulary. */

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
            <radialGradient id="ep-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#ep-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="ep-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#ep-firefly-g)" />
        </svg>
      )
    /* ── Malabar Lantern Night ── */
    case 'khatam':
      // 8-point star: two interlaced squares, the geometry that binds every section.
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 1.5 L15 6.8 L20.5 5.3 L19 10.8 L22.5 12 L19 13.2 L20.5 18.7 L15 17.2 L12 22.5 L9 17.2 L3.5 18.7 L5 13.2 L1.5 12 L5 10.8 L3.5 5.3 L9 6.8 Z" fill="currentColor" />
          <path d="M12 7.5 L13.6 10.4 L16.5 12 L13.6 13.6 L12 16.5 L10.4 13.6 L7.5 12 L10.4 10.4 Z" fill="rgba(5,13,8,0.45)" />
        </svg>
      )
    case 'lantern':
      // A spark shed by a pierced lantern: warm core with four soft rays.
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="ep-lantern-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.35" stopColor="currentColor" stopOpacity="0.5" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#ep-lantern-g)" />
          <path d="M12 5 V19 M5 12 H19" stroke="currentColor" strokeOpacity="0.55" strokeWidth="0.7" strokeLinecap="round" />
        </svg>
      )
    case 'henna':
      // Mylanchi leaf: small, simple, elliptic, with a single midrib.
      return (
        <svg viewBox="0 0 16 28" aria-hidden="true">
          <path d="M8 1 C14 7 14.5 18 8 27 C1.5 18 2 7 8 1Z" fill="currentColor" />
          <path d="M8 4 C8.4 12 8.3 19 8 25" stroke="rgba(5,13,8,0.32)" strokeWidth="0.8" fill="none" />
        </svg>
      )
    case 'rosePetal':
      // Rose petal from the attar tray: a cupped heart with a darker heel.
      return (
        <svg viewBox="0 0 26 24" aria-hidden="true">
          <path d="M13 23 C5 19 1 13 2.5 7.5 C4 2.5 9 1.5 13 5.5 C17 1.5 22 2.5 23.5 7.5 C25 13 21 19 13 23Z" fill="currentColor" />
          <path d="M13 23 C11 19 10.5 15 13 11 C15.5 15 15 19 13 23Z" fill="rgba(5,13,8,0.18)" />
        </svg>
      )
    case 'smoke':
      // Bukhoor smoke: a soft curl, drawn as a thin tapering ribbon.
      return (
        <svg viewBox="0 0 20 40" aria-hidden="true">
          <path d="M10 39 C3 31 17 25 10 17 C4 10 15 6 11 1" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.7" />
          <path d="M10 39 C3 31 17 25 10 17" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.25" />
        </svg>
      )
    case 'star':
      // A night-sky star: needle-thin rays, smaller than the brass khatam.
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0 L12.9 11.1 L24 12 L12.9 12.9 L12 24 L11.1 12.9 L0 12 L11.1 11.1Z" fill="currentColor" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" />
        </svg>
      )
    case 'glint':
      // Lantern light on backwater: a short horizontal shimmer.
      return (
        <svg viewBox="0 0 32 8" aria-hidden="true">
          <defs>
            <linearGradient id="ep-glint-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="0" />
              <stop offset="0.5" stopColor="currentColor" stopOpacity="1" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="3" width="32" height="2" rx="1" fill="url(#ep-glint-g)" />
        </svg>
      )
    case 'attar':
      // A drop of attar oil: teardrop with a bright meniscus.
      return (
        <svg viewBox="0 0 16 24" aria-hidden="true">
          <path d="M8 1 C11 7 14 11 14 15.5 A6 6 0 0 1 2 15.5 C2 11 5 7 8 1Z" fill="currentColor" />
          <ellipse cx="6" cy="15" rx="1.6" ry="2.6" fill="rgba(255,240,210,0.45)" />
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

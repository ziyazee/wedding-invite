/* Santorini Blue — vector particle sprites. Inline SVG, tinted with currentColor, no image assets.
   Island set: bougainvillea bracts, olive leaves, sea glints, ceramic tile stars, a distant gull. */

import type { SpriteKind } from '../contract'

export function Sprite({ kind }: { kind: SpriteKind }) {
  switch (kind) {
    case 'bract':
      // A bougainvillea bract: papery heart-shaped leaf with three soft veins and a cream floret.
      return (
        <svg viewBox="0 0 28 30" aria-hidden="true">
          <path d="M14 29 C6 23 1.5 16 2.5 9.5 C3.4 4 8.6 1.6 14 6.2 C19.4 1.6 24.6 4 25.5 9.5 C26.5 16 22 23 14 29Z" fill="currentColor" />
          <path d="M14 27 C13.4 20 13.6 13 14 7.5 M14 20 C10.5 17 8 13 7.2 9 M14 20 C17.5 17 20 13 20.8 9" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          <circle cx="14" cy="22" r="1.5" fill="#f6ecd2" />
        </svg>
      )
    case 'olive-leaf':
      // Narrow lanceolate olive leaf, pale silvery underside on one half.
      return (
        <svg viewBox="0 0 12 36" aria-hidden="true">
          <path d="M6 1 C10.4 9 10.8 24 6 35 C1.2 24 1.6 9 6 1Z" fill="currentColor" />
          <path d="M6 3 C8.6 11 8.8 23 6 33 Z" fill="rgba(255,255,255,0.28)" />
          <path d="M6 3 L6 33" stroke="rgba(30,40,24,0.25)" strokeWidth="0.6" />
        </svg>
      )
    case 'sea-glint':
      // Four-point Aegean water glint with a soft halo.
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="sb-glint-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill="url(#sb-glint-g)" />
          <path d="M12 2 C12.6 9 15 11.4 22 12 C15 12.6 12.6 15 12 22 C11.4 15 9 12.6 2 12 C9 11.4 11.4 9 12 2Z" fill="currentColor" />
        </svg>
      )
    case 'tile-star':
      // Eight-petal rosette from a hand-painted Aegean ceramic tile.
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <g fill="currentColor">
            <path d="M12 1.5 C13.6 5 13.6 8 12 10 C10.4 8 10.4 5 12 1.5Z" />
            <path d="M12 22.5 C10.4 19 10.4 16 12 14 C13.6 16 13.6 19 12 22.5Z" />
            <path d="M1.5 12 C5 10.4 8 10.4 10 12 C8 13.6 5 13.6 1.5 12Z" />
            <path d="M22.5 12 C19 13.6 16 13.6 14 12 C16 10.4 19 10.4 22.5 12Z" />
            <path d="M4.6 4.6 C8 5.6 9.6 7.4 10.2 10.2 C7.4 9.6 5.6 8 4.6 4.6Z" opacity="0.7" />
            <path d="M19.4 19.4 C16 18.4 14.4 16.6 13.8 13.8 C16.6 14.4 18.4 16 19.4 19.4Z" opacity="0.7" />
            <path d="M19.4 4.6 C18.4 8 16.6 9.6 13.8 10.2 C14.4 7.4 16 5.6 19.4 4.6Z" opacity="0.7" />
            <path d="M4.6 19.4 C5.6 16 7.4 14.4 10.2 13.8 C9.6 16.6 8 18.4 4.6 19.4Z" opacity="0.7" />
            <circle cx="12" cy="12" r="1.6" />
          </g>
        </svg>
      )
    case 'gull':
      // A far-off gull: two shallow brush arcs.
      return (
        <svg viewBox="0 0 32 14" aria-hidden="true">
          <path d="M1 9 C6 3 11 3 16 9 C21 3 26 3 31 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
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
            <radialGradient id="sb-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#sb-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="sb-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#sb-firefly-g)" />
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

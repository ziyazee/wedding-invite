/* Golden — vector particle sprites. Inline SVG, tinted with currentColor, no image assets. */

import type { SpriteKind } from '../contract'

export function Sprite({ kind }: { kind: SpriteKind }) {
  switch (kind) {
    case 'leaf-tip':
      return (
        <svg viewBox="0 0 20 28" aria-hidden="true">
          <path fill="currentColor" d="M3 26C0 16 3 10 9 8c5-2 7-5 8-7 2 11 1 20-14 25Z" />
          <path fill="none" stroke="var(--an-bg-deep)" strokeWidth="1" d="M4 24c4-8 8-10 11-17" />
        </svg>
      )
    case 'jasmine':
      return (
        <svg viewBox="0 0 30 32" aria-hidden="true">
          <g fill="currentColor">
            {[0, 72, 144, 216, 288].map(angle => (
              <path key={angle} transform={`rotate(${angle} 15 16)`} d="M15 17C9 12 9 7 14 2c5 2 6 9 1 15Z" />
            ))}
          </g>
          <circle cx="15" cy="16" r="2.3" fill="var(--an-gold)" />
        </svg>
      )
    case 'rose-petal':
      return (
        <svg viewBox="0 0 26 24" aria-hidden="true">
          <path fill="currentColor" d="M4 4c3-2 7-2 10 0 4-2 9 0 10 4 1 7-5 12-12 15C9 18-2 10 4 4Z" />
          <path fill="none" stroke="var(--an-bg-deep)" opacity=".35" d="M11.7 21C11 14 8 10 6 8" />
        </svg>
      )
    case 'inlay':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.45">
          <path d="M12 2 22 12 12 22 2 12Z" />
          <path d="M5 5h14v14H5Z" />
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
        </svg>
      )
    case 'glint':
      return (
        <svg viewBox="0 0 32 16" aria-hidden="true">
          <path fill="currentColor" d="M1 9c6-.4 10-1.5 13.4-2.3L17 2l.2 4.7c3 .6 8.5.3 13.8.2-7.6 2.5-10.7 2.6-13.9 2.7L15 14l-.5-4.2C10 10 5 9.9 1 9Z" />
        </svg>
      )
    case 'brass':
      return (
        <svg viewBox="0 0 18 26" aria-hidden="true">
          <path fill="currentColor" d="m9 1 2.4 7.1c1.7 4.2 5.2 6.5 5 10.4-.1 3.6-3.5 6.5-7.4 6.5s-7.3-2.9-7.4-6.5c-.2-3.9 3.4-6.2 5-10.4Z" />
          <path d="M5 19c0-2 1-4.2 2.2-5.4" fill="none" stroke="var(--an-text)" strokeWidth="1.3" strokeLinecap="round" />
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
            <radialGradient id="an-ember-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.45" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#an-ember-g)" />
        </svg>
      )
    case 'firefly':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <radialGradient id="an-firefly-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.25" stopColor="currentColor" stopOpacity="0.7" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="12" fill="url(#an-firefly-g)" />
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

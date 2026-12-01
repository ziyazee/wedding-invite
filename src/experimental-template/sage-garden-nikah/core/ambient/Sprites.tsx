/* Sage Garden Nikah — vector particle sprites. Inline SVG, tinted with currentColor, no image assets.
   Garden vocabulary only: olive leaves, motia jasmine, gypsophila sprigs, eight-point shamsa stars
   and gilt dust. Aniconic: no birds, butterflies or figures. */

import type { SpriteKind } from '../contract'

/** Points of an n-fold star polygon, centred in a box of `size`. */
function starPoints(n: number, outer: number, inner: number, size: number): string {
  const c = size / 2
  const pts: string[] = []
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? outer : inner
    const a = (Math.PI * i) / n - Math.PI / 2
    pts.push(`${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
}

const KHATAM = starPoints(8, 11.5, 8.8, 24)
const JASMINE_PETAL = 'M16 15 C12.6 11.4 12.8 4.6 16 1.8 C19.2 4.6 19.4 11.4 16 15Z'
const GYPSO_FLORETS: Array<[number, number, number]> = [
  [9, 7, 2.1], [14, 4, 1.8], [20, 5.5, 2.2], [24.5, 9.5, 1.7], [6, 12, 1.6],
  [12, 10, 1.5], [18, 10.5, 1.9], [23, 15, 1.5], [15, 14, 1.3],
]

export function Sprite({ kind }: { kind: SpriteKind }) {
  switch (kind) {
    case 'olive-leaf':
      return (
        <svg viewBox="0 0 12 36" aria-hidden="true">
          <path d="M6 0.8 C10.2 8 10.8 24 6 35.2 C1.2 24 1.8 8 6 0.8Z" fill="currentColor" />
          <path d="M6 0.8 C10.2 8 10.8 24 6 35.2 C7.4 24 7.6 10 6 0.8Z" fill="rgba(255,253,246,0.22)" />
          <path d="M6 3 C6.4 13 6.3 24 6 33" stroke="rgba(255,253,246,0.45)" strokeWidth="0.5" fill="none" />
        </svg>
      )
    case 'jasmine':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d={JASMINE_PETAL}
              transform={`rotate(${deg} 16 16)`}
              fill="currentColor"
              stroke="rgba(120,92,50,0.32)"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="16" cy="16" r="2.4" fill="#E2C98F" />
          <circle cx="16" cy="16" r="1" fill="#9A7840" />
        </svg>
      )
    case 'gypsophila':
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M16 31 C16 24 15 19 15 14 M15.6 22 C12 18 10 13 9 7 M15.4 19 C18 15 19.6 10 20 5.5 M15.2 17 C11 15 7.5 13.5 6 12 M15.8 20 C20 18 22.5 16 23 15 M15.5 24 C19 21 23 13 24.5 9.5"
            stroke="rgba(102,117,56,0.65)"
            strokeWidth="0.7"
            fill="none"
            strokeLinecap="round"
          />
          {GYPSO_FLORETS.map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="currentColor" stroke="rgba(120,92,50,0.28)" strokeWidth="0.4" />
          ))}
        </svg>
      )
    case 'shamsa-star':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polygon points={KHATAM} fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      )
    case 'gilt-mote':
      return (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <defs>
            <radialGradient id="sgn-gilt-g">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="8" cy="8" r="8" fill="url(#sgn-gilt-g)" />
          <path d="M8 3.2 L9 7 L12.8 8 L9 9 L8 12.8 L7 9 L3.2 8 L7 7Z" fill="currentColor" />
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
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 24 32" aria-hidden="true">
          <path d="M12 1 C23 10 21 25 12 31 C3 25 1 10 12 1Z" fill="currentColor" />
        </svg>
      )
    case 'ember':
    case 'firefly':
    case 'mote':
    default:
      return (
        <svg viewBox="0 0 8 8" aria-hidden="true">
          <circle cx="4" cy="4" r="3" fill="currentColor" />
        </svg>
      )
  }
}

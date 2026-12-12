import type { CSSProperties } from 'react'

const SEEDS = [
  { x: 6, d: 0, t: 15, s: 12, r: 1 },
  { x: 18, d: 6.5, t: 18, s: 9, r: -1 },
  { x: 31, d: 2.4, t: 16, s: 14, r: 1 },
  { x: 47, d: 9.1, t: 19, s: 10, r: -1 },
  { x: 58, d: 4.2, t: 14, s: 12, r: 1 },
  { x: 71, d: 11.5, t: 17, s: 9, r: -1 },
  { x: 83, d: 1.3, t: 15.5, s: 13, r: 1 },
  { x: 93, d: 7.7, t: 18.5, s: 10, r: -1 },
  { x: 39, d: 13.2, t: 16.5, s: 8, r: 1 },
  { x: 65, d: 15.4, t: 20, s: 11, r: -1 },
]

/** Four-petal florets drifting down the viewport. */
export default function WkFlorets({ shape }: { shape: 'floret' | 'star' }) {
  return (
    <div className="wk-florets" aria-hidden="true">
      {SEEDS.map((p, i) => (
        <span
          key={i}
          className="wk-floret"
          style={
            {
              left: `${p.x}%`,
              width: `${p.s}px`,
              height: `${p.s}px`,
              animationDelay: `${p.d}s`,
              animationDuration: `${p.t}s`,
              '--wk-spin': `${p.r * 320}deg`,
            } as CSSProperties
          }
        >
          <svg viewBox="-10 -10 20 20">
            {shape === 'star' ? (
              <path d="M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4 Z" />
            ) : (
              <g>
                <ellipse cx="0" cy="-4.6" rx="3.2" ry="4.6" />
                <ellipse cx="4.6" cy="0" rx="4.6" ry="3.2" />
                <ellipse cx="0" cy="4.6" rx="3.2" ry="4.6" />
                <ellipse cx="-4.6" cy="0" rx="4.6" ry="3.2" />
                <circle r="1.8" className="wk-floret-eye" />
              </g>
            )}
          </svg>
        </span>
      ))}
    </div>
  )
}

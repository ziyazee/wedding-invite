/* Palace Walk — the courtyard's living water, drawn over the court plate in plate coordinates
   (viewBox 900×1600 = the plate). The pool's own pixels are re-drawn through a slowly drifting
   displacement so the reflection wavers; sunset glints slide across the surface; the fountain jet
   breathes, throws droplets and sends rings out across the pool. Static under reduced motion.
   Colours are warm to match the deep-sunset courtyard. */

import { useId } from 'react'

/** Water outline and fountain, measured on court-mid (fractions of the plate). */
const POOL = [
  [0.446, 0.639],
  [0.557, 0.639],
  [0.701, 0.8375],
  [0.297, 0.8375],
] as const
const FOUNTAIN = { x: 0.5, jetTop: 0.6605, base: 0.6996, ringW: 0.182 }

const W = 900
const H = 1600
const poolPoints = POOL.map(([x, y]) => `${x * W},${y * H}`).join(' ')
const region = { x: 0.29 * W, y: 0.635 * H, width: 0.42 * W, height: 0.21 * H }

const DROPS = Array.from({ length: 10 }, (_, i) => i)

export default function CourtWater({ src, still }: { src: string; still: boolean }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className="pw-water" aria-hidden="true">
      <svg className="pw-water__svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <clipPath id={`${id}-pool`}>
            <polygon points={poolPoints} />
          </clipPath>
          <filter id={`${id}-waver`} filterUnits="userSpaceOnUse" {...region} colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.006 0.07" numOctaves="2" seed="4" result="noise">
              {!still && (
                <animate
                  attributeName="baseFrequency"
                  dur="14s"
                  values="0.006 0.07; 0.008 0.085; 0.006 0.07"
                  repeatCount="indefinite"
                />
              )}
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id={`${id}-glint`} filterUnits="userSpaceOnUse" {...region} colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.01 0.16" numOctaves="1" seed="9">
              {!still && (
                <animate
                  attributeName="baseFrequency"
                  dur="9s"
                  values="0.01 0.16; 0.013 0.19; 0.01 0.16"
                  repeatCount="indefinite"
                />
              )}
            </feTurbulence>
            {/* keep only the brightest crests, as soft white glints */}
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.86  0 0 0 0 0.66  9 0 0 0 -5.3" />
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
          <linearGradient id={`${id}-near`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" stopOpacity="1" />
          </linearGradient>
          <mask id={`${id}-fade`}>
            <rect {...region} fill={`url(#${id}-near)`} />
          </mask>
        </defs>

        <g clipPath={`url(#${id}-pool)`}>
          <image href={src} width={W} height={H} preserveAspectRatio="none" filter={`url(#${id}-waver)`} />
          <rect {...region} fill="#fff" filter={`url(#${id}-glint)`} mask={`url(#${id}-fade)`} className="pw-water__glints" />
        </g>
      </svg>

      <div
        className="pw-fountain"
        style={{
          left: `${(FOUNTAIN.x - FOUNTAIN.ringW / 2) * 100}%`,
          width: `${FOUNTAIN.ringW * 100}%`,
          top: `${(FOUNTAIN.jetTop - 0.02) * 100}%`,
          height: `${(FOUNTAIN.base - FOUNTAIN.jetTop + 0.03) * 100}%`,
        }}
      >
        <i className="pw-fountain__jet" />
        <i className="pw-fountain__jet pw-fountain__jet--side" />
        <i className="pw-fountain__jet pw-fountain__jet--side pw-fountain__jet--right" />
        {DROPS.map((i) => (
          <i key={i} className="pw-fountain__drop" style={{ ['--i' as string]: i }} />
        ))}
        <i className="pw-fountain__ring" />
        <i className="pw-fountain__ring" style={{ animationDelay: '-1.3s' }} />
        <i className="pw-fountain__ring" style={{ animationDelay: '-2.6s' }} />
      </div>
    </div>
  )
}

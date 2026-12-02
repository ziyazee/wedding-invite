import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Couple divider: a row of whitewashed steps and a meander key, the island's painted stair-edge. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sb-divider sb-divider--meander" aria-hidden="true">
      <svg width="276" height="44" viewBox="0 0 276 44">
        {/* left meander key */}
        <path className="sb-draw" pathLength="1" d="M4 30 H16 V16 H34 V30 H24 V22 H28" />
        <path className="sb-draw" pathLength="1" d="M34 30 H46 V16 H64 V30 H54 V22 H58" />
        <path className="sb-draw" pathLength="1" d="M64 30 H76 V16 H94 V30 H84 V22 H88 M94 30 H112" />
        {/* centre tile with a painted rosette */}
        <path className="sb-draw" pathLength="1" d="M124 8 H152 V36 H124 Z" />
        <path className="sb-draw" pathLength="1" d="M138 12 C142 18 142 26 138 32 C134 26 134 18 138 12 Z M128 22 C134 18 142 18 148 22 C142 26 134 26 128 22 Z" />
        {/* right meander key */}
        <path className="sb-draw" pathLength="1" d="M272 30 H260 V16 H242 V30 H252 V22 H248" />
        <path className="sb-draw" pathLength="1" d="M242 30 H230 V16 H212 V30 H222 V22 H218" />
        <path className="sb-draw" pathLength="1" d="M212 30 H200 V16 H182 V30 H192 V22 H188 M182 30 H164" />
      </svg>
    </div>
  )
}

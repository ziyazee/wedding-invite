import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Opening divider: a brushed Aegean swell rolling out from a small cobalt dome. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sb-divider sb-divider--swell" aria-hidden="true">
      <svg width="280" height="60" viewBox="0 0 280 60">
        {/* left swell */}
        <path className="sb-draw" pathLength="1" d="M6 44 C22 36 34 50 50 44 S 78 36 94 44 S 112 50 118 46" />
        <path className="sb-draw" pathLength="1" d="M30 54 C44 48 58 58 72 52 S 96 48 108 53" />
        {/* right swell */}
        <path className="sb-draw" pathLength="1" d="M274 44 C258 36 246 50 230 44 S 202 36 186 44 S 168 50 162 46" />
        <path className="sb-draw" pathLength="1" d="M250 54 C236 48 222 58 208 52 S 184 48 172 53" />
        {/* dome on a whitewashed drum */}
        <path className="sb-draw" pathLength="1" d="M122 46 V30 H158 V46" />
        <path className="sb-draw" pathLength="1" d="M124 30 C124 16 132 8 140 8 C148 8 156 16 156 30" />
        <path className="sb-draw" pathLength="1" d="M136 46 V39 C136 36.5 138 35 140 35 C142 35 144 36.5 144 39 V46" />
        <path className="sb-draw" pathLength="1" d="M140 8 V3" />
        <circle cx="140" cy="2" r="1.8" fill="var(--sb-dawn)" />
      </svg>
    </div>
  )
}

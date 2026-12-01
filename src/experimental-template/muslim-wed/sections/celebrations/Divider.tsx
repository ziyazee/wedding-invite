import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Celebrations divider: a silk ribbon. A soft ribbon line runs in from both sides, twisting once
    on each side, and ties in a bow at the centre with two trailing tails. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="mw-divider mw-divider--ribbon" aria-hidden="true">
      <svg width="280" height="44" viewBox="0 0 280 44">
        {/* ribbon runs with a single twist each side */}
        <path className="mw-draw" pathLength="1" d="M0 18 C24 18 34 12 50 12 C66 12 70 24 86 24 C102 24 110 18 124 18" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M0 21 C24 21 36 15 50 15 C64 15 70 27 86 27 C100 27 110 21 124 21" />
        <path className="mw-draw" pathLength="1" d="M280 18 C256 18 246 12 230 12 C214 12 210 24 194 24 C178 24 170 18 156 18" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M280 21 C256 21 244 15 230 15 C216 15 210 27 194 27 C180 27 170 21 156 21" />
        {/* the bow */}
        <path className="mw-draw" pathLength="1" d="M140 19 C130 8 116 8 118 17 C120 26 132 23 140 19Z" />
        <path className="mw-draw" pathLength="1" d="M140 19 C150 8 164 8 162 17 C160 26 148 23 140 19Z" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M126 15 C130 15 134 17 136 19 M154 15 C150 15 146 17 144 19" />
        {/* tails */}
        <path className="mw-draw" pathLength="1" d="M138 21 C134 28 130 34 124 40 L130 40" />
        <path className="mw-draw" pathLength="1" d="M142 21 C146 28 150 34 156 40 L150 40" />
        <rect className="mw-fill-gold" x="137" y="16" width="6" height="6" rx="2" />
      </svg>
    </div>
  )
}

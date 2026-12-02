/* Couple → Countdown divider: woven kuruthola chevron & sacred thamara lotus flourish. */

import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kd-divider kd-couple-div" aria-hidden="true">
      <svg width="316" height="38" viewBox="0 0 316 38">
        <path className="kd-draw" pathLength="1" d="M10 19 C54 19 82 25 124 19" />
        <path className="kd-draw" pathLength="1" d="M56 19 L62 14 L68 19 L62 24 Z" />
        {/* Eight-petal thamara lotus center */}
        <path
          className="kd-draw"
          pathLength="1"
          d="M158 5 C163 12 164 20 158 27 C152 20 153 12 158 5 Z"
        />
        <path
          className="kd-draw"
          pathLength="1"
          d="M158 27 C149 24 143 18 144 11 C150 13 155 18 158 27 Z M158 27 C167 24 173 18 172 11 C166 13 161 18 158 27 Z"
        />
        <path className="kd-draw" pathLength="1" d="M138 28 C148 32 168 32 178 28" />
        <circle cx="158" cy="17" r="1.8" className="kd-fill-gold" />
        <path className="kd-draw" pathLength="1" d="M248 19 L254 14 L260 19 L254 24 Z" />
        <path className="kd-draw" pathLength="1" d="M192 19 C234 25 262 19 306 19" />
      </svg>
    </div>
  )
}

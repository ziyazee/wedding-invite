import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** RSVP divider: a teak window sill at dusk — a row of small cusped niches on a moulded rail,
 *  with a single lamp burning in the centre niche, leading out to the closing window. */
export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="ep-divider ep-divider--rsvp" aria-hidden="true">
      <svg width="300" height="60" viewBox="0 0 300 60">
        {/* moulded rail */}
        <path className="ep-draw" pathLength="1" d="M4 48 H296" />
        <path className="ep-draw" pathLength="1" d="M24 53 H276" />
        {/* side niches */}
        <path className="ep-draw" pathLength="1" d="M60 48 V34 C60 26 66 22 72 18 C78 22 84 26 84 34 V48" />
        <path className="ep-draw" pathLength="1" d="M216 48 V34 C216 26 222 22 228 18 C234 22 240 26 240 34 V48" />
        <path className="ep-draw" pathLength="1" d="M100 48 V30 C100 20 108 14 116 10 C124 14 132 20 132 30 V48" />
        <path className="ep-draw" pathLength="1" d="M168 48 V30 C168 20 176 14 184 10 C192 14 200 20 200 30 V48" />
        {/* centre niche with the lamp */}
        <path className="ep-draw" pathLength="1" d="M138 48 V22 C138 12 144 6 150 2 C156 6 162 12 162 22 V48" />
        <path className="ep-draw" pathLength="1" d="M144 42 C144 38 156 38 156 42 C156 44 144 44 144 42 Z M150 38 C147 34 149 30 150 27 C151 30 153 34 150 38" />
        <circle className="ep-fill-gold" cx="30" cy="48" r="1.5" />
        <circle className="ep-fill-gold" cx="270" cy="48" r="1.5" />
        <circle className="ep-fill-gold" cx="150" cy="2" r="1.4" />
      </svg>
    </div>
  )
}

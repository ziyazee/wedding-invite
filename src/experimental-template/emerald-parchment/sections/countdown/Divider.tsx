import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Countdown divider: from the harbour to the evenings. A low uru-prow wave line rises into a
 *  small cusped arch, with three brass drops beneath it like lamps reflected on still water. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="ep-divider ep-divider--countdown" aria-hidden="true">
      <svg width="290" height="64" viewBox="0 0 290 64">
        {/* water lines */}
        <path className="ep-draw" pathLength="1" d="M4 30 C24 26 40 34 60 30 C80 26 96 34 116 30" />
        <path className="ep-draw" pathLength="1" d="M174 30 C194 26 210 34 230 30 C250 26 266 34 286 30" />
        <path className="ep-draw" pathLength="1" d="M34 40 C50 37 62 43 78 40 M212 40 C228 37 240 43 256 40" />
        {/* cusped arch */}
        <path className="ep-draw" pathLength="1" d="M116 30 C122 30 124 24 130 24 C132 16 138 10 145 6 C152 10 158 16 160 24 C166 24 168 30 174 30" />
        <path className="ep-draw" pathLength="1" d="M137 30 C139 22 142 18 145 15 C148 18 151 22 153 30" />
        {/* reflected lamps */}
        <path className="ep-draw" pathLength="1" d="M145 30 V40 M133 30 V36 M157 30 V36" />
        <path className="ep-draw" pathLength="1" d="M145 41 C148 46 149 49 149 51 A4 4 0 0 1 141 51 C141 49 142 46 145 41Z" />
        <circle className="ep-fill-gold" cx="133" cy="38" r="1.8" />
        <circle className="ep-fill-gold" cx="157" cy="38" r="1.8" />
        <circle className="ep-fill-gold" cx="145" cy="6" r="1.6" />
      </svg>
    </div>
  )
}

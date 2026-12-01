import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** RSVP divider: an urli, the wide brass bowl of floating jasmine. Rim, foot and a ring of
 *  five floating blossoms, threaded to a hairline on either side. */
export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kn-divider" aria-hidden="true">
      <svg width="240" height="36" viewBox="0 0 240 36">
        <path className="kn-draw" pathLength="1" d="M0 16 H84 M156 16 H240" />
        <path className="kn-draw" pathLength="1" d="M88 12 H152 C150 26 138 30 120 30 C102 30 90 26 88 12 Z" />
        <path className="kn-draw" pathLength="1" d="M108 30 V34 H132 V30" />
        <circle className="kn-draw" pathLength="1" cx="104" cy="9" r="3" />
        <circle className="kn-draw" pathLength="1" cx="112" cy="6" r="3" />
        <circle className="kn-draw" pathLength="1" cx="120" cy="8" r="3" />
        <circle className="kn-draw" pathLength="1" cx="128" cy="6" r="3" />
        <circle className="kn-draw" pathLength="1" cx="136" cy="9" r="3" />
        <circle className="kn-fill-gold" cx="120" cy="8" r="1.2" />
      </svg>
    </div>
  )
}

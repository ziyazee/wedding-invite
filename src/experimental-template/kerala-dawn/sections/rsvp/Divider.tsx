/* RSVP → Closing divider: Udaya Sooryan (rising golden sun) crest heralding morning dawn. */

import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kd-divider kd-rsvp-div" aria-hidden="true">
      <svg width="320" height="40" viewBox="0 0 320 40">
        <path className="kd-draw" pathLength="1" d="M12 28 H122" />
        {/* Rising morning sun arc & rays */}
        <path className="kd-draw" pathLength="1" d="M134 28 A26 26 0 0 1 186 28" />
        <path className="kd-draw" pathLength="1" d="M142 28 A18 18 0 0 1 178 28" />
        <path className="kd-draw" pathLength="1" d="M160 3 V9 M139 8 L143 13 M181 8 L177 13 M125 18 L131 20 M195 18 L189 20" />
        <circle cx="160" cy="24" r="2.4" className="kd-fill-gold" />
        <path className="kd-draw" pathLength="1" d="M198 28 H308" />
      </svg>
    </div>
  )
}

/* Celebrations → RSVP divider: ceremonial kasavu border & twin kombu horn curves. */

import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kd-divider kd-celebrations-div" aria-hidden="true">
      <svg width="316" height="36" viewBox="0 0 316 36">
        {/* Left & right ceremonial kombu / lotus-vine curves */}
        <path className="kd-draw" pathLength="1" d="M14 20 H98 C116 20 124 9 138 9 C146 9 152 14 158 20" />
        <path className="kd-draw" pathLength="1" d="M302 20 H218 C200 20 192 9 178 9 C170 9 164 14 158 20" />
        <path className="kd-draw" pathLength="1" d="M144 24 L158 31 L172 24" />
        <circle cx="158" cy="18" r="2.2" className="kd-fill-gold" />
        <circle cx="96" cy="20" r="1.5" className="kd-fill-gold" />
        <circle cx="220" cy="20" r="1.5" className="kd-fill-gold" />
      </svg>
    </div>
  )
}

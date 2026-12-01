import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'
import { khatamPath } from '../ornaments'

/** RSVP divider: a sealed silk ribbon. Two ribbon tails fold out from a sage wax seal stamped with a
 *  khatam star, the ribbon running out as a fine double rule. */
export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="280" height="60" viewBox="0 0 280 60">
        <path className="sgn-draw" pathLength="1" d="M12 28 H112 M168 28 H268" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M40 32 H112 M168 32 H240" />
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M128 40 L120 56 L127 52 L131 58 L134 44" />
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M152 40 L160 56 L153 52 L149 58 L146 44" />
        <circle className="sgn-fill-sage" cx="140" cy="30" r="17" />
        <path className="sgn-draw" pathLength="1" d={khatamPath(11, 140, 30)} />
        <circle className="sgn-draw sgn-draw--fine" pathLength="1" cx="140" cy="30" r="14" />
        <circle className="sgn-fill-gold" cx="12" cy="28" r="1.8" />
        <circle className="sgn-fill-gold" cx="268" cy="28" r="1.8" />
        <circle className="sgn-fill-gold" cx="76" cy="28" r="1.3" />
        <circle className="sgn-fill-gold" cx="204" cy="28" r="1.3" />
      </svg>
    </div>
  )
}

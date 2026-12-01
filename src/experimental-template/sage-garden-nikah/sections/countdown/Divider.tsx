import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'
import { khatamPath } from '../ornaments'

/** Countdown divider: a chahar-bagh plan seen from above. Four rills cross at an octagonal hauz,
 *  quartered parterres sit in each corner and the walk runs out to either side. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="260" height="64" viewBox="0 0 260 64">
        <path className="sgn-draw" pathLength="1" d="M10 32 H98 M162 32 H250" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M28 28 H98 M28 36 H98 M162 28 H232 M162 36 H232" />
        <path className="sgn-draw" pathLength="1" d="M98 4 H162 V60 H98 Z" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M130 4 V60 M98 32 H162" />
        <path className="sgn-draw" pathLength="1" d="M124 23 L136 23 L142 29 L142 35 L136 41 L124 41 L118 35 L118 29 Z" />
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M104 10 H122 V24 H104 Z M138 10 H156 V24 H138 Z M104 40 H122 V54 H104 Z M138 40 H156 V54 H138 Z" />
        <path className="sgn-draw" pathLength="1" d={khatamPath(5, 130, 32)} />
        <circle className="sgn-fill-gold" cx="10" cy="32" r="1.8" />
        <circle className="sgn-fill-gold" cx="250" cy="32" r="1.8" />
        <circle className="sgn-fill-sage" cx="113" cy="17" r="2" />
        <circle className="sgn-fill-sage" cx="147" cy="17" r="2" />
        <circle className="sgn-fill-sage" cx="113" cy="47" r="2" />
        <circle className="sgn-fill-sage" cx="147" cy="47" r="2" />
      </svg>
    </div>
  )
}

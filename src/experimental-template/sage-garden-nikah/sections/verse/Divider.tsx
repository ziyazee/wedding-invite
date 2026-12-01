import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'
import { khatamPath, starPath } from '../ornaments'

const STARS = [92, 116, 140, 164, 188]

/** Verse divider: a girih band. Five interlocking khatam stars on a jadwal double rule,
 *  the centre star carrying a twelve-fold inlay. */
export default function VerseDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="280" height="48" viewBox="0 0 280 48">
        <path className="sgn-draw" pathLength="1" d="M12 24 H78 M202 24 H268" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M34 19 H78 M34 29 H78 M202 19 H246 M202 29 H246" />
        {STARS.map((x) => (
          <path key={x} className="sgn-draw" pathLength="1" d={khatamPath(14, x, 24)} />
        ))}
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d={starPath(12, 7, 4.6, 140, 24)} />
        <circle className="sgn-fill-gold" cx="12" cy="24" r="1.8" />
        <circle className="sgn-fill-gold" cx="268" cy="24" r="1.8" />
        <circle className="sgn-fill-sage" cx="104" cy="24" r="1.4" />
        <circle className="sgn-fill-sage" cx="176" cy="24" r="1.4" />
      </svg>
    </div>
  )
}

import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'
import { khatamPath } from '../ornaments'

const BUDS = [38, 62, 86, 110, 170, 194, 218, 242]

/** Celebrations divider: a jasmine gajra swag. Three scalloped swags of buds hang between brass pins,
 *  and short strands under the centre swag end in small eight-point stars. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="280" height="70" viewBox="0 0 280 70">
        <path className="sgn-draw" pathLength="1" d="M14 14 C40 34 74 34 100 14 C120 30 160 30 180 14 C206 34 240 34 266 14" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M14 18 C40 38 74 38 100 18 M180 18 C206 38 240 38 266 18" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M126 26 V44 M140 28 V54 M154 26 V44" />
        <path className="sgn-draw" pathLength="1" d={khatamPath(5, 126, 49)} />
        <path className="sgn-draw" pathLength="1" d={khatamPath(6.5, 140, 60)} />
        <path className="sgn-draw" pathLength="1" d={khatamPath(5, 154, 49)} />
        {BUDS.map((x) => (
          <circle key={x} className="sgn-fill-sage" cx={x} cy={x < 140 ? 14 + 20 * Math.sin(((x - 14) / 86) * Math.PI) * 0.9 : 14 + 20 * Math.sin(((x - 180) / 86) * Math.PI) * 0.9} r="1.6" />
        ))}
        <circle className="sgn-fill-gold" cx="14" cy="14" r="2.4" />
        <circle className="sgn-fill-gold" cx="100" cy="14" r="2.4" />
        <circle className="sgn-fill-gold" cx="180" cy="14" r="2.4" />
        <circle className="sgn-fill-gold" cx="266" cy="14" r="2.4" />
      </svg>
    </div>
  )
}

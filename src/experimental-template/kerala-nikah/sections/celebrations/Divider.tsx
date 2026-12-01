import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Celebrations divider: a string of mulla garland. A thread, then five hanging jasmine buds
 *  (pointed teardrops) of rising length, each ended with a bead, as strung across a doorway. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  const buds = [40, 90, 140, 190, 240]
  const sags = [8, 10, 11, 10, 8]
  return (
    <div ref={ref} className="kn-divider" aria-hidden="true">
      <svg width="280" height="42" viewBox="0 0 280 42">
        <path className="kn-draw" pathLength="1" d="M0 6 C70 14 210 14 280 6" />
        {buds.map((x, i) => {
          const sag = sags[i]
          return (
            <g key={x}>
              <path className="kn-draw" pathLength="1" d={`M${x} ${sag} V${sag + 5} M${x} ${sag + 5} C${x + 6} ${sag + 11} ${x + 5} ${sag + 19} ${x} ${sag + 23} C${x - 5} ${sag + 19} ${x - 6} ${sag + 11} ${x} ${sag + 5}Z`} />
              <circle className="kn-fill-gold" cx={x} cy={sag + 26} r="1.8" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

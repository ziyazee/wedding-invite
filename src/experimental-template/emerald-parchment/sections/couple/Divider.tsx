import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Couple divider: a strip of Malabar teak lattice — lozenges shrinking outward from a centre
 *  octagram, as if the screen of the lantern room tapered off into the night outside. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  const diamonds = [34, 22, 14]
  let x = 120
  const left: string[] = []
  const right: string[] = []
  diamonds.forEach((d) => {
    x -= d + 4
    left.push(`M${x} 24 L${x + d / 2} ${24 - d / 2} L${x + d} 24 L${x + d / 2} ${24 + d / 2} Z`)
    right.push(`M${280 - x} 24 L${280 - x - d / 2} ${24 - d / 2} L${280 - x - d} 24 L${280 - x - d / 2} ${24 + d / 2} Z`)
  })
  return (
    <div ref={ref} className="ep-divider ep-divider--couple" aria-hidden="true">
      <svg width="280" height="48" viewBox="0 0 280 48">
        <path className="ep-draw" pathLength="1" d="M0 24 H40 M240 24 H280" />
        {left.map((d, i) => <path key={`l${i}`} className="ep-draw" pathLength="1" d={d} />)}
        {right.map((d, i) => <path key={`r${i}`} className="ep-draw" pathLength="1" d={d} />)}
        <path className="ep-draw" pathLength="1" d="M140 4 L146 14 L157 11 L154 22 L164 24 L154 26 L157 37 L146 34 L140 44 L134 34 L123 37 L126 26 L116 24 L126 22 L123 11 L134 14 Z" />
        <path className="ep-draw" pathLength="1" d="M140 14 L150 24 L140 34 L130 24 Z" />
        <circle className="ep-fill-gold" cx="140" cy="24" r="2" />
      </svg>
    </div>
  )
}

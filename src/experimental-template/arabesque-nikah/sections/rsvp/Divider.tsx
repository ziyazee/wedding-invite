import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

// Ripples from the rosewater vessel.
const strokes = [
  'M3 25 Q39 17 74 24 T124 22',
  'M20 31 Q50 26 80 30 T117 29',
  'M132 21 Q135 17 140 6 Q145 17 148 21 A8 8 0 1 1 132 21Z',
  'M156 22 Q175 29 206 24 T277 25',
  'M163 29 Q177 34 200 30 T260 31',
]

export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="an-divider" aria-hidden="true">
      <svg width="250" height="42" viewBox="0 0 280 44">
        {strokes.map(d => <path key={d} pathLength="1" className="an-draw" d={d} />)}
      </svg>
    </div>
  )
}

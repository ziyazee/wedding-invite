import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

// Leaflets opening into a watercourse.
const strokes = [
  'M4 24 Q45 25 69 17 T110 20',
  'M56 20 Q46 7 35 11 Q40 20 56 20Z',
  'M80 17 Q74 5 66 6 Q65 14 80 17Z',
  'M126 21 Q131 5 140 3 Q149 5 154 21 Q146 29 140 31 Q134 29 126 21Z',
  'M140 8 V26',
  'M170 20 Q189 12 211 17 T276 24',
  'M224 20 Q234 7 245 11 Q240 20 224 20Z',
  'M200 17 Q206 5 214 6 Q215 14 200 17Z',
]

export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="an-divider" aria-hidden="true">
      <svg width="250" height="42" viewBox="0 0 280 44">
        {strokes.map(d => <path key={d} pathLength="1" className="an-draw" d={d} />)}
      </svg>
    </div>
  )
}

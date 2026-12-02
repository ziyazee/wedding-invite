import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

// Jasmine buds strung on two soft loops.
const strokes = [
  'M4 11 Q38 40 76 19 T140 16 T204 19 T276 11',
  'M21 22 Q16 29 18 34 Q28 31 21 22Z',
  'M51 27 Q48 35 53 40 Q60 33 51 27Z',
  'M86 16 Q88 9 95 7 Q97 14 86 16Z',
  'M140 16 Q131 26 140 35 Q149 26 140 16Z',
  'M194 16 Q192 9 185 7 Q183 14 194 16Z',
  'M229 27 Q232 35 227 40 Q220 33 229 27Z',
  'M259 22 Q264 29 262 34 Q252 31 259 22Z',
]

export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="an-divider" aria-hidden="true">
      <svg width="250" height="42" viewBox="0 0 280 44">
        {strokes.map(d => <path key={d} pathLength="1" className="an-draw" d={d} />)}
      </svg>
    </div>
  )
}

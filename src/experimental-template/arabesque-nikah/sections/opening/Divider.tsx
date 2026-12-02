import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

const thresholdLines = [
  'M8 15 H60 C72 15 76 21 87 21 H106',
  'M248 15 H196 C184 15 180 21 169 21 H150',
  'M102 21 L115 8 L128 21 L115 34 Z',
  'M128 21 L141 8 L154 21 L141 34 Z',
  'M118 21 L128 11 L138 21 L128 31 Z',
]

export default function OpeningDivider({ ctx }: SectionProps) {
  const root = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={root} className="an-divider an-threshold" aria-hidden="true">
      <svg viewBox="0 0 256 42" focusable="false">
        {thresholdLines.map((line) => (
          <path key={line} className="an-draw" pathLength="1" d={line} />
        ))}
        <circle cx="128" cy="21" r="2" fill="var(--an-gold-bright)" />
      </svg>
    </div>
  )
}

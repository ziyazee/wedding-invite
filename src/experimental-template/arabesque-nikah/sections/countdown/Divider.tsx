import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="an-divider an-countdown-divider" aria-hidden="true">
      <svg width="198" height="34" viewBox="0 0 198 34">
        <g className="an-countdown-divider__reflection">
          <path className="an-draw" pathLength="1" d="M4 19c19 1 26-4 41-4s23 6 38 4m32 0c14 2 23-4 38-4s23 5 41 4" />
          <path className="an-draw" pathLength="1" d="M50 22c11 2 17 2 26 1m46 0c10 1 17 1 26-1" />
        </g>
        <path className="an-draw" pathLength="1" d="M99 3c-.8 5.3-6.6 8.5-6.6 13.2a6.6 6.6 0 1 0 13.2 0c0-4.7-5.8-7.9-6.6-13.2Z" />
        <path className="an-draw" pathLength="1" d="M95 16c0 2 1.5 3.8 3.7 4" />
        <path className="an-draw" pathLength="1" d="M85 26c8 2 20 2 28 0m-21 5h14" />
      </svg>
    </div>
  )
}

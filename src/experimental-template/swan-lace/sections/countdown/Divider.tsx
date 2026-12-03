import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** A band of lace scallops: n arcs between x0 and x1 on one baseline, a tiny forget-me-not above each. */
function scallops(x0: number, x1: number, y: number, n: number): string {
  const w = (x1 - x0) / n
  let d = `M${x0} ${y}`
  for (let i = 0; i < n; i++) d += ` a${w / 2} ${w / 2.4} 0 0 1 ${w} 0`
  return d
}

const BLOOMS = [60, 100, 140, 180, 220]

/** Countdown divider: a lace scallop with five tiny forget-me-nots, a hairline above it. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sw-divider" aria-hidden="true">
      <svg width="280" height="36" viewBox="0 0 280 36">
        <path className="sw-draw" pathLength="1" d="M20 8 H260" style={{ opacity: 0.55 }} />
        <path className="sw-draw sw-draw--blue" pathLength="1" d={scallops(20, 260, 14, 12)} />
        {BLOOMS.map((x) => (
          <g key={x} transform={`translate(${x} 29)`}>
            <path
              className="sw-draw"
              pathLength="1"
              d="M0 -4 C2.4 -4 3 -1.6 1.2 -0.6 C3.2 0 3.2 2.8 0.8 3 C0 4.8 -2.2 4 -1.4 2 C-3.4 2.4 -4 0 -2 -0.8 C-3.2 -2.4 -1.6 -4 0 -4Z"
            />
            <circle className="sw-fill-gold" cx="0" cy="0" r="0.9" />
          </g>
        ))}
      </svg>
    </div>
  )
}

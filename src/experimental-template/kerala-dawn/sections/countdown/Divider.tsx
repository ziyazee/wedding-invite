/* Countdown → Celebrations divider: temple-pond water ripples cradling a kindi & lotus bud. */

import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kd-divider kd-countdown-div" aria-hidden="true">
      <svg width="320" height="36" viewBox="0 0 320 36">
        <path className="kd-draw" pathLength="1" d="M12 18 Q52 12 92 18 T138 18" />
        <path className="kd-draw" pathLength="1" d="M36 24 Q74 20 112 24" />
        {/* Central lotus bud emerging from pond ripple */}
        <path className="kd-draw" pathLength="1" d="M160 5 C165 11 165 19 160 25 C155 19 155 11 160 5 Z" />
        <path className="kd-draw" pathLength="1" d="M146 25 Q160 31 174 25" />
        <circle cx="142" cy="18" r="1.5" className="kd-fill-gold" />
        <circle cx="178" cy="18" r="1.5" className="kd-fill-gold" />
        <path className="kd-draw" pathLength="1" d="M182 18 Q228 24 268 18 T308 18" />
        <path className="kd-draw" pathLength="1" d="M208 24 Q246 20 284 24" />
      </svg>
    </div>
  )
}

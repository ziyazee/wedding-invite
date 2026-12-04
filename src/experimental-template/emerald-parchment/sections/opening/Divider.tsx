import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Opening divider: leaving the velvet for the lantern room. A cusped lantern-hook arch hangs a
 *  small 8-point star on a chain between two brass rules; each rule ends in a curled finial. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="ep-divider ep-divider--opening" aria-hidden="true">
      <svg width="280" height="78" viewBox="0 0 280 78">
        {/* rules with curled finials */}
        <path className="ep-draw" pathLength="1" d="M8 22 H104" />
        <path className="ep-draw" pathLength="1" d="M176 22 H272" />
        <path className="ep-draw" pathLength="1" d="M8 22 C2 22 2 14 8 14 C12 14 12 19 9 19" />
        <path className="ep-draw" pathLength="1" d="M272 22 C278 22 278 14 272 14 C268 14 268 19 271 19" />
        {/* cusped arch the chain hangs from */}
        <path className="ep-draw" pathLength="1" d="M104 22 C110 22 112 16 118 16 C122 10 128 6 140 2 C152 6 158 10 162 16 C168 16 170 22 176 22" />
        <path className="ep-draw" pathLength="1" d="M122 22 C126 14 132 11 140 8 C148 11 154 14 158 22" />
        {/* chain */}
        <path className="ep-draw" pathLength="1" d="M140 8 V44" />
        <path className="ep-draw" pathLength="1" d="M137 18 H143 M137 28 H143 M137 38 H143" />
        {/* the star on the chain */}
        <path className="ep-draw" pathLength="1" d="M140 44 L144 51 L151 50 L150 57 L156 60 L150 63 L151 70 L144 69 L140 76 L136 69 L129 70 L130 63 L124 60 L130 57 L129 50 L136 51 Z" />
        <circle className="ep-fill-gold" cx="140" cy="60" r="2.4" />
        <circle className="ep-fill-gold" cx="104" cy="22" r="1.6" />
        <circle className="ep-fill-gold" cx="176" cy="22" r="1.6" />
      </svg>
    </div>
  )
}

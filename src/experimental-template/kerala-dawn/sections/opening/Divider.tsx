/* Opening → Couple divider: a Kerala chuttuvilakku five-flame brass oil-lamp rail. */

import { useDrawOnScroll } from '../../core'
import type { SectionProps } from '../../core'

export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kd-divider kd-opening-div" aria-hidden="true">
      <svg width="312" height="36" viewBox="0 0 312 36">
        <path className="kd-draw" pathLength="1" d="M8 22 H112" />
        <path className="kd-draw" pathLength="1" d="M92 18 C104 18 110 12 118 12 C124 12 128 17 134 19" />
        {/* Central bhadradeepam lamp bowl & stand */}
        <path className="kd-draw" pathLength="1" d="M136 20 C144 25 168 25 176 20" />
        <path className="kd-draw" pathLength="1" d="M156 24 V31 M147 31 H165" />
        {/* Five sacred wicks */}
        <path
          d="M156 6 C158.2 10 158.6 13.4 156 16.2 C153.4 13.4 153.8 10 156 6 Z"
          fill="var(--kd-lamp)"
        />
        <path
          d="M145 10 C146.6 12.8 147 15.2 145 17.2 C143 15.2 143.4 12.8 145 10 Z M167 10 C168.6 12.8 169 15.2 167 17.2 C165 15.2 165.4 12.8 167 10 Z"
          fill="var(--kd-gold-bright)"
          opacity="0.9"
        />
        <circle cx="137" cy="17" r="1.4" className="kd-fill-gold" />
        <circle cx="175" cy="17" r="1.4" className="kd-fill-gold" />
        <path className="kd-draw" pathLength="1" d="M178 19 C184 17 188 12 194 12 C202 12 208 18 220 18" />
        <path className="kd-draw" pathLength="1" d="M200 22 H304" />
      </svg>
    </div>
  )
}

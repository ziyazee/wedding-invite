import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** RSVP divider: a sealed letter afloat on two small Aegean waves. */
export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sb-divider sb-divider--letter" aria-hidden="true">
      <svg width="250" height="50" viewBox="0 0 250 50">
        <path className="sb-draw" pathLength="1" d="M8 34 C20 28 30 38 42 33 S 66 28 78 33 S 96 38 104 34" />
        <path className="sb-draw" pathLength="1" d="M242 34 C230 28 220 38 208 33 S 184 28 172 33 S 154 38 146 34" />
        <path className="sb-draw" pathLength="1" d="M107 12 H143 V40 H107 Z" />
        <path className="sb-draw" pathLength="1" d="M107 12 L125 28 L143 12" />
        <path className="sb-draw" pathLength="1" d="M107 40 L120 26 M143 40 L130 26" />
        <path d="M125 33 C121 29.6 120 26.4 121.7 24.8 C123.2 23.4 124.5 24.2 125 25.6 C125.5 24.2 126.8 23.4 128.3 24.8 C130 26.4 129 29.6 125 33Z" fill="var(--sb-dawn)" />
      </svg>
    </div>
  )
}

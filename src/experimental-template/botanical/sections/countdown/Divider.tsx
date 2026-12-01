import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Countdown divider: a herbarium specimen tag tied to the rule with a twine loop. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="bt-divider bt-divider--tag" aria-hidden="true">
      <svg width="270" height="54" viewBox="0 0 270 54">
        <path className="bt-draw" pathLength="1" d="M16 18 H104" />
        <path className="bt-draw" pathLength="1" d="M166 18 H254" />
        <path className="bt-draw" pathLength="1" d="M104 18 C112 10 120 12 120 18 C120 24 110 26 108 20 C106 14 116 8 124 14" />
        <path className="bt-draw" pathLength="1" d="M166 18 C158 10 150 12 150 18 C150 24 160 26 162 20 C164 14 154 8 146 14" />
        <path className="bt-draw" pathLength="1" d="M124 14 C130 18 133 22 135 28 M146 14 C140 18 137 22 135 28" />
        <path className="bt-draw" pathLength="1" d="M122 30 H148 L152 36 V48 H118 V36 Z" />
        <circle className="bt-draw" pathLength="1" cx="135" cy="35" r="1.8" />
        <path className="bt-draw" pathLength="1" d="M124 42 H146 M128 45 H142" />
        <circle className="bt-fill-gold" cx="16" cy="18" r="1.5" />
        <circle className="bt-fill-gold" cx="254" cy="18" r="1.5" />
      </svg>
    </div>
  )
}

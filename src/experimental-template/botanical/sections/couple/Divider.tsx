import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Couple divider: a hair-fine gypsophila spray arching over a ruled line, florets dotted along it. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="bt-divider bt-divider--spray" aria-hidden="true">
      <svg width="260" height="46" viewBox="0 0 260 46">
        <path className="bt-draw" pathLength="1" d="M20 36 H240" />
        <path className="bt-draw" pathLength="1" d="M130 36 C120 24 104 16 84 13 M130 36 C140 24 156 16 176 13" />
        <path className="bt-draw" pathLength="1" d="M112 24 C108 18 102 12 96 8 M148 24 C152 18 158 12 164 8 M130 36 C129 26 130 16 132 6" />
        <path className="bt-draw" pathLength="1" d="M98 15 C94 20 88 22 82 22 M162 15 C166 20 172 22 178 22" />
        <g className="bt-divider__florets">
          <circle cx="84" cy="13" r="2.6" />
          <circle cx="80" cy="15.5" r="1.6" />
          <circle cx="96" cy="8" r="2.4" />
          <circle cx="82" cy="22" r="1.8" />
          <circle cx="132" cy="6" r="2.8" />
          <circle cx="128" cy="8" r="1.5" />
          <circle cx="164" cy="8" r="2.4" />
          <circle cx="176" cy="13" r="2.6" />
          <circle cx="180" cy="15.5" r="1.6" />
          <circle cx="178" cy="22" r="1.8" />
        </g>
        <circle className="bt-fill-gold" cx="20" cy="36" r="1.6" />
        <circle className="bt-fill-gold" cx="240" cy="36" r="1.6" />
      </svg>
    </div>
  )
}

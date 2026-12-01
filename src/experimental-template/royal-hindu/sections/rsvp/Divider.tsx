import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** RSVP divider: two hamsas facing a lotus bud across a rule, drawn on above the closing scene. */
export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="rh-divider" aria-hidden="true">
      <svg width="280" height="60" viewBox="0 0 280 60">
        <path className="rh-draw" pathLength="1" d="M8 50 H272" />
        <path className="rh-draw" pathLength="1" d="M76 48 C66 48 56 44 54 36 C60 38 66 38 70 36 C76 32 82 30 88 32 C94 22 96 14 104 10 C110 8 114 12 112 16 L118 17 L111 19 C106 18 102 22 100 30 C98 38 96 44 88 48 Z" />
        <path className="rh-draw" pathLength="1" d="M204 48 C214 48 224 44 226 36 C220 38 214 38 210 36 C204 32 198 30 192 32 C186 22 184 14 176 10 C170 8 166 12 168 16 L162 17 L169 19 C174 18 178 22 180 30 C182 38 184 44 192 48 Z" />
        <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M68 40 C74 36 80 36 86 40 M212 40 C206 36 200 36 194 40" />
        <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M140 14 C146 22 147 32 140 46 C133 32 134 22 140 14 Z M140 46 C134 44 127 39 125 31 C131 32 137 38 140 46 C143 38 149 32 155 31 C153 39 146 44 140 46" />
        <circle className="rh-fill-gold" cx="106" cy="13" r="1.2" />
        <circle className="rh-fill-gold" cx="174" cy="13" r="1.2" />
        <circle className="rh-fill-gold" cx="140" cy="50" r="2.2" />
      </svg>
    </div>
  )
}

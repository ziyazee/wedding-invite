import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Countdown divider: a cusped Rajmahal jali arch, its lattice of interlocking quatrefoils drawn on. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="rh-divider" aria-hidden="true">
      <svg width="280" height="72" viewBox="0 0 280 72">
        <path className="rh-draw" pathLength="1" d="M8 64 H104 M176 64 H272" />
        <path className="rh-draw" pathLength="1" d="M104 64 V40 C104 34 108 32 110 28 C108 22 114 16 120 18 C120 10 130 6 134 10 C136 4 144 4 146 10 C150 6 160 10 160 18 C166 16 172 22 170 28 C172 32 176 34 176 40 V64" />
        <path className="rh-draw" pathLength="1" d="M114 64 V42 C114 34 122 26 130 24 C134 22 138 20 140 18 C142 20 146 22 150 24 C158 26 166 34 166 42 V64" />
        <path className="rh-draw" pathLength="1" d="M140 30 L145 35 L140 40 L135 35 Z M130 40 L135 45 L130 50 L125 45 Z M140 40 L145 45 L140 50 L135 45 Z M150 40 L155 45 L150 50 L145 45 Z M135 50 L140 55 L135 60 L130 55 Z M145 50 L150 55 L145 60 L140 55 Z" />
        <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M140 4 V0 M38 64 C38 56 46 52 52 56 C58 52 66 56 66 64 M242 64 C242 56 234 52 228 56 C222 52 214 56 214 64" />
        <circle className="rh-fill-gold" cx="140" cy="10" r="1.8" />
        <circle className="rh-fill-sindoor" cx="52" cy="60" r="1.6" />
        <circle className="rh-fill-sindoor" cx="228" cy="60" r="1.6" />
      </svg>
    </div>
  )
}

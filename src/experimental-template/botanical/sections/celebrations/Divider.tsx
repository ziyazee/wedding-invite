import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Celebrations divider: an orangery fanlight — a glazed half-round with radiating bars — on a stone sill. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="bt-divider bt-divider--fanlight" aria-hidden="true">
      <svg width="280" height="56" viewBox="0 0 280 56">
        <path className="bt-draw" pathLength="1" d="M12 48 H100 M180 48 H268" />
        <path className="bt-draw" pathLength="1" d="M96 52 H184" />
        <path className="bt-draw" pathLength="1" d="M100 48 A40 40 0 0 1 180 48" />
        <path className="bt-draw" pathLength="1" d="M112 48 A28 28 0 0 1 168 48" />
        <path className="bt-draw" pathLength="1" d="M128 48 A12 12 0 0 1 152 48" />
        <path className="bt-draw" pathLength="1" d="M140 36 V8 M131.5 39.5 L111.7 19.7 M148.5 39.5 L168.3 19.7 M128 48 H100 M152 48 H180" />
        <path className="bt-draw" pathLength="1" d="M128.9 41.5 L104.6 31.5 M151.1 41.5 L175.4 31.5 M135.4 36.9 L125.2 11.1 M144.6 36.9 L154.8 11.1" />
        <path className="bt-draw" pathLength="1" d="M60 48 C62 42 68 40 72 41 C70 46 66 48 60 48Z M220 48 C218 42 212 40 208 41 C210 46 214 48 220 48Z" />
        <circle className="bt-fill-gold" cx="140" cy="5" r="2" />
      </svg>
    </div>
  )
}

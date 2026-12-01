import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Couple divider: a run of thengu-leaf chevrons (the kasavu border step). A centre diamond is flanked by
 *  two palm-frond fans, each leaflet a single stroke, drawn out from the middle. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kn-divider" aria-hidden="true">
      <svg width="260" height="36" viewBox="0 0 260 36">
        <path className="kn-draw" pathLength="1" d="M6 18 H64" />
        <path className="kn-draw" pathLength="1" d="M196 18 H254" />
        <path className="kn-draw" pathLength="1" d="M110 18 C98 16 88 10 80 4 M110 18 C98 18 86 18 76 18 M110 18 C98 20 88 26 80 32" />
        <path className="kn-draw" pathLength="1" d="M150 18 C162 16 172 10 180 4 M150 18 C162 18 174 18 184 18 M150 18 C162 20 172 26 180 32" />
        <path className="kn-draw" pathLength="1" d="M130 6 L142 18 L130 30 L118 18 Z" />
        <rect className="kn-fill-gold" x="128" y="16" width="4" height="4" />
      </svg>
    </div>
  )
}

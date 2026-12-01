import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Opening divider: a khatam. Two squares set 45 degrees apart make the eight-point star of the Malabar
 *  timber lattice, drawn out from its centre with a bead on each side like jasmine on a thread. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kn-divider" aria-hidden="true">
      <svg width="280" height="40" viewBox="0 0 280 40">
        <path className="kn-draw" pathLength="1" d="M10 20 H104" />
        <path className="kn-draw" pathLength="1" d="M176 20 H270" />
        <path className="kn-draw" pathLength="1" d="M140 3 L146.5 13.5 L157 20 L146.5 26.5 L140 37 L133.5 26.5 L123 20 L133.5 13.5 Z" />
        <path className="kn-draw" pathLength="1" d="M140 11 L144 16 L149 20 L144 24 L140 29 L136 24 L131 20 L136 16 Z" />
        <circle className="kn-fill-gold" cx="112" cy="20" r="3" />
        <circle className="kn-fill-gold" cx="168" cy="20" r="3" />
        <rect className="kn-fill-gold" x="138" y="18" width="4" height="4" transform="rotate(45 140 20)" />
      </svg>
    </div>
  )
}

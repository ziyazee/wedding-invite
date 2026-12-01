import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Countdown divider: an azhi arch (the barred window of a Malabar house) with a finial,
 *  its three vertical bars drawn upward like a sunrise over the backwater line. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="kn-divider" aria-hidden="true">
      <svg width="240" height="34" viewBox="0 0 240 34">
        <path className="kn-draw" pathLength="1" d="M0 30 H88" />
        <path className="kn-draw" pathLength="1" d="M152 30 H240" />
        <path className="kn-draw" pathLength="1" d="M96 30 V20 C96 12 108 10 120 4 C132 10 144 12 144 20 V30 Z" />
        <path className="kn-draw" pathLength="1" d="M108 30 V14 M120 30 V8 M132 30 V14" />
        <path className="kn-draw" pathLength="1" d="M120 4 V0" />
        <circle className="kn-fill-gold" cx="120" cy="1.5" r="1.8" />
      </svg>
    </div>
  )
}

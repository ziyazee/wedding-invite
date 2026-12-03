import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** RSVP divider: a long feather quill laid across the page, barbs drawn along its vane, a dot of ink at its tip. */
const BARBS = Array.from({ length: 11 }, (_, i) => {
  const x = 78 + i * 12
  const rise = 7 - Math.abs(i - 4) * 0.45
  return `M${x} 17 L${x + 5} ${17 - rise} M${x} 17 L${x + 5} ${17 + rise}`
}).join(' ')

export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sw-divider" aria-hidden="true">
      <svg width="280" height="34" viewBox="0 0 280 34">
        {/* quill shaft and vane outline */}
        <path className="sw-draw" pathLength="1" d="M20 17 H240" />
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M70 17 C100 4 170 3 224 14 C228 15.6 228 18.4 224 20 C170 31 100 30 70 17Z" />
        {/* barbs */}
        <path className="sw-draw sw-draw--blue" pathLength="1" d={BARBS} style={{ opacity: 0.8 }} />
        {/* nib */}
        <path className="sw-draw" pathLength="1" d="M20 17 L12 19 L14 17 L12 15Z" />
        <circle className="sw-fill-gold" cx="6" cy="21" r="1.4" />
        {/* tail flourish */}
        <path className="sw-draw" pathLength="1" d="M240 17 C250 17 254 11 260 11 C266 11 266 18 260 18 C255 18 256 14 260 14" />
      </svg>
    </div>
  )
}

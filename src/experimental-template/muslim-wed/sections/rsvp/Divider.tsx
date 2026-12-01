import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** RSVP divider: a pressed seal on a double rule. Twin hairlines run to a small scalloped wax
    disc with a fine inner ring; a short laurel spray leans out from either side of it. */
export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="mw-divider mw-divider--seal" aria-hidden="true">
      <svg width="260" height="40" viewBox="0 0 260 40">
        {/* double rules */}
        <path className="mw-draw" pathLength="1" d="M0 20 H96 M164 20 H260" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M20 24 H92 M168 24 H240" />
        {/* laurel sprays */}
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M110 20 C104 14 98 12 92 12 M102 15 C100 11 96 10 93 11 C95 14 99 15 102 15Z" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M150 20 C156 14 162 12 168 12 M158 15 C160 11 164 10 167 11 C165 14 161 15 158 15Z" />
        {/* scalloped wax disc */}
        <path
          className="mw-draw"
          pathLength="1"
          d="M130 4 C134 4 135 6 138 6.5 C141 7 143 8 144.5 10.5 C146 13 145.5 15 146 17 C146.5 19.5 146 21 145.5 23 C145 25.5 144 27.5 141.5 29.5 C139 31.5 137 31 134.5 32 C132.5 32.8 131.5 33 130 33 C127.5 33 126 32 124 31.5 C121.5 31 119.5 30 118 27.5 C116.5 25 117 23 116.5 21 C116 18.5 116.5 17 117.5 15 C118.5 12.5 119.5 10.5 122 8.5 C124.5 6.5 126.5 6 128 5 C128.6 4.5 129.3 4 130 4Z"
        />
        <circle className="mw-draw mw-draw--fine" pathLength="1" cx="131" cy="18.5" r="8.5" />
        <circle className="mw-fill-gold" cx="131" cy="18.5" r="2.2" />
      </svg>
    </div>
  )
}

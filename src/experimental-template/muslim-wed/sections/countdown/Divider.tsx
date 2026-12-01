import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Countdown divider: a chandelier arm. A gold rule bows gently from a centre bobeche; crystal drops of
    graded length hang along it, longest at the centre, as on the chandelier in the Opening film. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  const drops = [
    { x: 64, len: 6 },
    { x: 88, len: 9 },
    { x: 110, len: 12 },
    { x: 170, len: 12 },
    { x: 192, len: 9 },
    { x: 216, len: 6 },
  ]
  return (
    <div ref={ref} className="mw-divider mw-divider--chandelier" aria-hidden="true">
      <svg width="280" height="48" viewBox="0 0 280 48">
        {/* the bowed arm */}
        <path className="mw-draw" pathLength="1" d="M0 8 H40 C80 8 110 18 140 18 C170 18 200 8 240 8 H280" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M44 12 C82 12 112 22 140 22 C168 22 198 12 236 12" />
        {/* bobeche */}
        <path className="mw-draw" pathLength="1" d="M130 18 C130 26 150 26 150 18" />
        {/* centre pendant */}
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M140 24 V30 M135 35 L140 30 L145 35 L140 46 Z M135 35 H145" />
        {/* graded crystal drops */}
        {drops.map(({ x, len }) => {
          const top = 10 + (Math.abs(140 - x) < 40 ? 8 : Math.abs(140 - x) < 70 ? 5 : 2)
          return (
            <path
              key={x}
              className="mw-draw mw-draw--fine"
              pathLength="1"
              d={`M${x} ${top} V${top + len - 5} M${x - 2.5} ${top + len - 2} L${x} ${top + len - 5} L${x + 2.5} ${top + len - 2} L${x} ${top + len + 4} Z`}
            />
          )
        })}
      </svg>
    </div>
  )
}

import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Couple divider: a pearl swag. A fine gold rule dips in two shallow swags from a centre pin;
    pearls hang along each swag and a small laurel pair crowns the pin. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  const pearls = [38, 66, 94, 186, 214, 242]
  return (
    <div ref={ref} className="mw-divider mw-divider--swag" aria-hidden="true">
      <svg width="280" height="44" viewBox="0 0 280 44">
        {/* end rules */}
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M0 10 H18 M262 10 H280" />
        {/* the swags */}
        <path className="mw-draw" pathLength="1" d="M18 10 C50 34 98 34 132 12" />
        <path className="mw-draw" pathLength="1" d="M262 10 C230 34 182 34 148 12" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 10 C54 28 96 28 128 10" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M256 10 C226 28 184 28 152 10" />
        {/* laurel pair over the centre pin */}
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M140 12 C134 8 128 7 122 9 C127 13 134 13 140 12Z" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M140 12 C146 8 152 7 158 9 C153 13 146 13 140 12Z" />
        <circle className="mw-fill-gold" cx="140" cy="12" r="2.4" />
        {/* hanging pearls */}
        {pearls.map((x, i) => {
          const y = 23 + (i % 3 === 1 ? 4 : 0)
          return (
            <g key={x}>
              <path className="mw-draw mw-draw--fine" pathLength="1" d={`M${x} ${y} V${y + 6}`} />
              <circle className="mw-divider__pearl" cx={x} cy={y + 9} r="2.6" />
            </g>
          )
        })}
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M140 15 V30" />
        <ellipse className="mw-divider__pearl" cx="140" cy="34" rx="3.2" ry="4.2" />
      </svg>
    </div>
  )
}

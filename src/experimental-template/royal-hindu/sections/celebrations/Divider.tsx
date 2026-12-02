import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

const LEAVES = [38, 66, 94, 122, 158, 186, 214, 242]

/** Celebrations divider: a bandhanwar swag of mango leaves with three temple bells, drawn on. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="rh-divider" aria-hidden="true">
      <svg width="280" height="70" viewBox="0 0 280 70">
        <path className="rh-draw" pathLength="1" d="M10 10 C60 30 100 34 140 34 C180 34 220 30 270 10" />
        {LEAVES.map((x) => {
          const y = 10 + 24 * Math.sin((Math.PI * (x - 10)) / 260)
          return (
            <path
              key={x}
              className="rh-draw"
              pathLength="1"
              d={`M${x} ${y.toFixed(1)} C${x - 5} ${(y + 6).toFixed(1)} ${x - 4} ${(y + 13).toFixed(1)} ${x} ${(y + 18).toFixed(1)} C${x + 4} ${(y + 13).toFixed(1)} ${x + 5} ${(y + 6).toFixed(1)} ${x} ${y.toFixed(1)} M${x} ${(y + 3).toFixed(1)} V${(y + 15).toFixed(1)}`}
            />
          )
        })}
        <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M140 34 V46 M104 32 V40 M176 32 V40" />
        <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M134 58 C134 51 136.5 46 140 46 C143.5 46 146 51 146 58 Z M99.5 49 C99.5 44 101.5 40 104 40 C106.5 40 108.5 44 108.5 49 Z M171.5 49 C171.5 44 173.5 40 176 40 C178.5 40 180.5 44 180.5 49 Z" />
        <circle className="rh-fill-gold" cx="140" cy="61" r="1.8" />
        <circle className="rh-fill-gold" cx="104" cy="51.5" r="1.3" />
        <circle className="rh-fill-gold" cx="176" cy="51.5" r="1.3" />
        <circle className="rh-fill-sindoor" cx="10" cy="10" r="2.4" />
        <circle className="rh-fill-sindoor" cx="270" cy="10" r="2.4" />
      </svg>
    </div>
  )
}

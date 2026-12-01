import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'
import { khatamPath } from '../ornaments'

/** Programme divider: a tadhhib cartouche. A lobed manuscript panel with a central lozenge,
 *  pointed finials at each end, and a dotted gilt border running out along the rule. */
export default function ProgrammeDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="280" height="56" viewBox="0 0 280 56">
        <path className="sgn-draw" pathLength="1" d="M10 28 H76 M204 28 H270" />
        <path
          className="sgn-draw"
          pathLength="1"
          d="M76 28 C82 22 88 16 98 16 C104 10 112 10 116 14 H164 C168 10 176 10 182 16 C192 16 198 22 204 28 C198 34 192 40 182 40 C176 46 168 46 164 42 H116 C112 46 104 46 98 40 C88 40 82 34 76 28Z"
        />
        <path className="sgn-draw sgn-draw--sage sgn-draw--fine" pathLength="1" d="M120 28 L140 18 L160 28 L140 38 Z" />
        <path className="sgn-draw" pathLength="1" d={khatamPath(6, 140, 28)} />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M92 28 C98 24 104 24 110 28 C104 32 98 32 92 28Z M170 28 C176 24 182 24 188 28 C182 32 176 32 170 28Z" />
        <circle className="sgn-fill-gold" cx="22" cy="28" r="1.2" />
        <circle className="sgn-fill-gold" cx="36" cy="28" r="1.2" />
        <circle className="sgn-fill-gold" cx="50" cy="28" r="1.2" />
        <circle className="sgn-fill-gold" cx="230" cy="28" r="1.2" />
        <circle className="sgn-fill-gold" cx="244" cy="28" r="1.2" />
        <circle className="sgn-fill-gold" cx="258" cy="28" r="1.2" />
      </svg>
    </div>
  )
}

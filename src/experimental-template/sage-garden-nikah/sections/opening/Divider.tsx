import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'
import { khatamPath } from '../ornaments'

/** Opening divider: the portico threshold. A cusped stucco arch rises from a jadwal double rule,
 *  olive sprigs lean in from either side and two khatam stars close the rule. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="280" height="78" viewBox="0 0 280 78">
        <path className="sgn-draw" pathLength="1" d="M22 68 H104 M176 68 H258" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M40 72 H104 M176 72 H240" />
        <path
          className="sgn-draw"
          pathLength="1"
          d="M104 72 V44 C104 38 108 35 112 35 C112 29 117 25 122 26 C123 19 130 15 135 16 L140 6 L145 16 C150 15 157 19 158 26 C163 25 168 29 168 35 C172 35 176 38 176 44 V72"
        />
        <path
          className="sgn-draw sgn-draw--fine"
          pathLength="1"
          d="M114 72 V48 C114 44 117 42 120 42 C120 37 124 34 128 35 C129 30 134 27 140 22 C146 27 151 30 152 35 C156 34 160 37 160 42 C163 42 166 44 166 48 V72"
        />
        <path className="sgn-draw" pathLength="1" d={khatamPath(6, 140, 54)} />
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M58 68 C66 64 76 60 92 60" />
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M222 68 C214 64 204 60 188 60" />
        <path className="sgn-fill-sage" d="M70 63 C72 57 78 55 82 55 C80 60 75 63 70 63Z" />
        <path className="sgn-fill-sage" d="M80 61 C80 66 85 68 89 67 C88 63 84 61 80 61Z" />
        <path className="sgn-fill-sage" d="M210 63 C208 57 202 55 198 55 C200 60 205 63 210 63Z" />
        <path className="sgn-fill-sage" d="M200 61 C200 66 195 68 191 67 C192 63 196 61 200 61Z" />
        <path className="sgn-draw" pathLength="1" d={khatamPath(6, 14, 68)} />
        <path className="sgn-draw" pathLength="1" d={khatamPath(6, 266, 68)} />
        <circle className="sgn-fill-gold" cx="140" cy="4" r="2" />
      </svg>
    </div>
  )
}

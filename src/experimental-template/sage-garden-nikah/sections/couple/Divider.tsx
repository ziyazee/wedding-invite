import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Couple divider: an islimi split-palmette scroll. Two vines curl out from a central rosette,
 *  each ending in a split palmette, with olive leaves set along the stems. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="280" height="60" viewBox="0 0 280 60">
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M128 30 C112 30 104 16 90 16 C74 16 70 34 54 36 C40 38 30 28 30 22 C30 16 38 14 41 20" />
        <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M152 30 C168 30 176 16 190 16 C206 16 210 34 226 36 C240 38 250 28 250 22 C250 16 242 14 239 20" />
        <path className="sgn-draw" pathLength="1" d="M30 22 C22 18 14 22 10 30 C18 30 24 28 30 22 C26 30 26 38 30 44 C34 36 32 28 30 22" />
        <path className="sgn-draw" pathLength="1" d="M250 22 C258 18 266 22 270 30 C262 30 256 28 250 22 C254 30 254 38 250 44 C246 36 248 28 250 22" />
        <path className="sgn-fill-sage" d="M98 18 C100 10 108 7 113 8 C110 14 104 18 98 18Z" />
        <path className="sgn-fill-sage" d="M72 28 C66 24 64 17 66 13 C71 17 73 22 72 28Z" />
        <path className="sgn-fill-sage" d="M182 18 C180 10 172 7 167 8 C170 14 176 18 182 18Z" />
        <path className="sgn-fill-sage" d="M208 28 C214 24 216 17 214 13 C209 17 207 22 208 28Z" />
        <path className="sgn-draw" pathLength="1" d="M140 18 C146 24 146 36 140 42 C134 36 134 24 140 18Z" />
        <path className="sgn-draw" pathLength="1" d="M128 30 C134 24 146 24 152 30 C146 36 134 36 128 30Z" />
        <circle className="sgn-fill-gold" cx="140" cy="30" r="2.4" />
        <circle className="sgn-fill-gold" cx="140" cy="10" r="1.4" />
        <circle className="sgn-fill-gold" cx="140" cy="50" r="1.4" />
      </svg>
    </div>
  )
}

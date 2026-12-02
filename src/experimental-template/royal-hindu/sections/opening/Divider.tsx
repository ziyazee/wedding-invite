import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Opening divider: a cusped torana lintel with three temple bells, drawn on between hero and body. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="rh-divider rh-divider--torana" aria-hidden="true">
      <svg width="280" height="64" viewBox="0 0 280 64">
        <path className="rh-draw" pathLength="1" d="M6 12 H274" />
        <path className="rh-draw" pathLength="1" d="M40 12 C40 22 52 26 60 22 C66 30 80 32 88 24 C96 34 112 36 120 26 C126 34 134 36 140 30 C146 36 154 34 160 26 C168 36 184 34 192 24 C200 32 214 30 220 22 C228 26 240 22 240 12" />
        <path className="rh-draw" pathLength="1" d="M88 24 V36 M140 30 V44 M192 24 V36" />
        <path className="rh-draw" pathLength="1" d="M83 46 C83 40 85 36 88 36 C91 36 93 40 93 46 Z M134 56 C134 49 136.5 44 140 44 C143.5 44 146 49 146 56 Z M187 46 C187 40 189 36 192 36 C195 36 197 40 197 46 Z" />
        <path className="rh-draw" pathLength="1" d="M6 12 C14 6 22 6 28 12 M274 12 C266 6 258 6 252 12" />
        <circle className="rh-fill-gold" cx="88" cy="48.5" r="1.4" />
        <circle className="rh-fill-gold" cx="140" cy="58.5" r="1.6" />
        <circle className="rh-fill-gold" cx="192" cy="48.5" r="1.4" />
        <circle className="rh-fill-sindoor" cx="140" cy="12" r="3" />
      </svg>
    </div>
  )
}

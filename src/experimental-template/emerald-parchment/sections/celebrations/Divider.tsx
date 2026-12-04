import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Celebrations divider: an islimi split-palmette pair scrolling out from a small khatam, the vine
 *  of the event corners drawn as a single line before the guest is asked to reply. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="ep-divider ep-divider--celebrations" aria-hidden="true">
      <svg width="300" height="56" viewBox="0 0 300 56">
        {/* left vine */}
        <path className="ep-draw" pathLength="1" d="M128 28 C110 28 100 18 86 18 C72 18 66 30 54 30 C44 30 40 22 32 22 C24 22 20 28 10 28" />
        <path className="ep-draw" pathLength="1" d="M86 18 C84 10 92 6 98 10 C94 12 92 16 94 20" />
        <path className="ep-draw" pathLength="1" d="M54 30 C52 38 60 42 66 38 C62 36 60 32 62 28" />
        <path className="ep-draw" pathLength="1" d="M108 24 C106 32 112 38 118 36" />
        {/* right vine */}
        <path className="ep-draw" pathLength="1" d="M172 28 C190 28 200 18 214 18 C228 18 234 30 246 30 C256 30 260 22 268 22 C276 22 280 28 290 28" />
        <path className="ep-draw" pathLength="1" d="M214 18 C216 10 208 6 202 10 C206 12 208 16 206 20" />
        <path className="ep-draw" pathLength="1" d="M246 30 C248 38 240 42 234 38 C238 36 240 32 238 28" />
        <path className="ep-draw" pathLength="1" d="M192 24 C194 32 188 38 182 36" />
        {/* centre khatam */}
        <path className="ep-draw" pathLength="1" d="M150 10 L155 19 L165 17 L162 26 L170 28 L162 30 L165 39 L155 37 L150 46 L145 37 L135 39 L138 30 L130 28 L138 26 L135 17 L145 19 Z" />
        <circle className="ep-fill-gold" cx="150" cy="28" r="2.2" />
        <circle className="ep-fill-gold" cx="10" cy="28" r="1.5" />
        <circle className="ep-fill-gold" cx="290" cy="28" r="1.5" />
      </svg>
    </div>
  )
}

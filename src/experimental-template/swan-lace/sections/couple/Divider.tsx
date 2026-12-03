import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Pearls on a string: a drooping catenary strung with beads, a small bow at the centre. */
const bez = (t: number, a: number, b: number, c: number, d: number) =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d
const BEADS = Array.from({ length: 13 }, (_, i) => {
  const t = (i + 1) / 14 // beads sit exactly on the string's cubic curve
  return {
    x: Math.round(bez(t, 10, 70, 210, 270) * 10) / 10,
    y: Math.round(bez(t, 6, 40, 40, 6) * 10) / 10,
    mid: i === 6,
  }
})

/** Couple divider: a string of pearls swagged across the page, tied with a small bow. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sw-divider" aria-hidden="true">
      <svg width="280" height="44" viewBox="0 0 280 44">
        <path className="sw-draw" pathLength="1" d="M10 6 C70 40 210 40 270 6" />
        {BEADS.filter((b) => !b.mid).map((b) => (
          <circle key={b.x} className="sw-fill-pearl" cx={b.x} cy={b.y} r={2.6} />
        ))}
        {/* bow at the lowest point */}
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M140 28 C132 20 122 22 124 29 C126 36 136 33 140 28Z" />
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M140 28 C148 20 158 22 156 29 C154 36 144 33 140 28Z" />
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M139 31 L134 41 M141 31 L146 41" />
        <circle className="sw-fill-gold" cx="140" cy="28" r="1.8" />
      </svg>
    </div>
  )
}

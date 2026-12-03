import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** One swan facing right, 70 x 60 box: back, S-neck, beak, wing and belly. */
const SWAN = {
  back: 'M4 44 C2 36 12 28 24 30 C34 31 38 36 46 36',
  neck: 'M46 36 C38 30 40 14 50 12 C56 11 60 14 59 19 L66 21',
  belly: 'M4 44 C14 54 38 54 50 42 C52 40 52 38 46 36',
  wing: 'M20 38 C26 31 36 32 41 39 M22 43 C28 38 34 38 38 43',
}

/** Opening divider: a pair of swans whose necks meet to make a heart, afloat on a rippling line. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sw-divider" aria-hidden="true" style={{ ['--sw-divider-y' as string]: '-96%' }}>
      <svg width="260" height="72" viewBox="0 0 220 72">
        {/* left swan, offset so its beak reaches the centre line */}
        <g transform="translate(39 4)">
          <path className="sw-draw" pathLength="1" d={SWAN.back} />
          <path className="sw-draw" pathLength="1" d={SWAN.neck} />
          <path className="sw-draw" pathLength="1" d={SWAN.belly} />
          <path className="sw-draw" pathLength="1" d={SWAN.wing} />
        </g>
        {/* right swan, mirrored about x = 110 */}
        <g transform="translate(181 4) scale(-1 1)">
          <path className="sw-draw" pathLength="1" d={SWAN.back} />
          <path className="sw-draw" pathLength="1" d={SWAN.neck} />
          <path className="sw-draw" pathLength="1" d={SWAN.belly} />
          <path className="sw-draw" pathLength="1" d={SWAN.wing} />
        </g>
        <circle className="sw-fill-gold" cx="110" cy="20" r="1.6" />
        {/* water */}
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M10 62 H80 M96 62 H124 M140 62 H210" />
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M52 68 H98 M122 68 H168" style={{ opacity: 0.6 }} />
      </svg>
    </div>
  )
}

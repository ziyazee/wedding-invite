import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/* One cusped Shahjahani arch, springing at y=72, apex at y=6, centred on x=140, 72 wide. */
const ARCH =
  'M104 72 V44 C104 38 108 35 112 35 C112 29 117 25 122 26 C123 19 130 15 135 16 L140 6 L145 16 C150 15 157 19 158 26 C163 25 168 29 168 35 C172 35 176 38 176 44 V72'

const place = (cx: number, scale: number) => `translate(${cx} 72) scale(${scale}) translate(-140 -72)`

/** Venue divider: the pavilion arcade. Three cusped arches stand on a jadwal plinth, the centre bay
 *  taller, with olive sprigs at either end of the walk. */
export default function VenueDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sgn-divider" aria-hidden="true">
      <svg width="280" height="76" viewBox="0 0 280 76">
        <path className="sgn-draw" pathLength="1" d="M14 72 H266" />
        <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M44 75 H236" />
        <path className="sgn-draw" pathLength="1" d={ARCH} transform={place(140, 0.78)} />
        <path className="sgn-draw sgn-draw--sage sgn-draw--fine" pathLength="1" d={ARCH} transform={place(140, 0.52)} />
        <path className="sgn-draw" pathLength="1" d={ARCH} transform={place(98, 0.5)} />
        <path className="sgn-draw" pathLength="1" d={ARCH} transform={place(182, 0.5)} />
        <circle className="sgn-fill-gold" cx="140" cy="18" r="1.8" />
        <circle className="sgn-fill-gold" cx="14" cy="72" r="1.8" />
        <circle className="sgn-fill-gold" cx="266" cy="72" r="1.8" />
        <path className="sgn-fill-sage" d="M54 72 C56 64 64 60 70 61 C68 67 61 71 54 72Z" />
        <path className="sgn-fill-sage" d="M226 72 C224 64 216 60 210 61 C212 67 219 71 226 72Z" />
      </svg>
    </div>
  )
}

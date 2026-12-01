import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Opening divider: a gold-leaf cornice. A slender modern arch (outer line and a fine inner line)
    springs from two slim capitals; a pearl drop hangs at its crown between two laurel leaves.
    The Couple valance hangs from it. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="mw-divider mw-divider--cornice" aria-hidden="true">
      <svg width="300" height="64" viewBox="0 0 300 64">
        {/* springing rules */}
        <path className="mw-draw" pathLength="1" d="M0 56 H70 M230 56 H300" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M10 60 H66 M234 60 H290" />
        {/* slim capitals */}
        <path className="mw-draw" pathLength="1" d="M68 60 V46 H80 V60 M66 46 H82" />
        <path className="mw-draw" pathLength="1" d="M220 60 V46 H232 V60 M218 46 H234" />
        {/* the arch */}
        <path className="mw-draw" pathLength="1" d="M74 46 V36 C74 22 112 10 150 4 C188 10 226 22 226 36 V46" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M84 46 V38 C84 27 117 17 150 11 C183 17 216 27 216 38 V46" />
        {/* laurel leaves either side of the drop */}
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M150 11 C144 14 138 15 132 14 C137 10 144 10 150 11Z" />
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M150 11 C156 14 162 15 168 14 C163 10 156 10 150 11Z" />
        {/* pearl drop */}
        <path className="mw-draw mw-draw--fine" pathLength="1" d="M150 11 V22" />
        <ellipse cx="150" cy="26.5" rx="3.6" ry="4.6" className="mw-divider__pearl" />
      </svg>
    </div>
  )
}

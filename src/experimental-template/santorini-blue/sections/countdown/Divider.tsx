import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Countdown divider: a cobalt shutter pair hinged on a sill, with a bougainvillea bract at the latch. */
export default function CountdownDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sb-divider sb-divider--shutters" aria-hidden="true">
      <svg width="260" height="56" viewBox="0 0 260 56">
        <path className="sb-draw" pathLength="1" d="M6 48 H254" />
        <path className="sb-draw" pathLength="1" d="M20 52 H240" />
        {/* whitewashed window arch */}
        <path className="sb-draw" pathLength="1" d="M98 48 V14 C98 2 112 -2 130 -2 C148 -2 162 2 162 14 V48" />
        {/* left shutter, slats */}
        <path className="sb-draw" pathLength="1" d="M104 46 V12 C104 8 108 6 112 6 H128 V46 Z" />
        <path className="sb-draw" pathLength="1" d="M108 14 H126 M108 20 H126 M108 26 H126 M108 32 H126 M108 38 H126" />
        {/* right shutter, slats */}
        <path className="sb-draw" pathLength="1" d="M156 46 V12 C156 8 152 6 148 6 H132 V46 Z" />
        <path className="sb-draw" pathLength="1" d="M134 14 H152 M134 20 H152 M134 26 H152 M134 32 H152 M134 38 H152" />
        {/* sill trails */}
        <path className="sb-draw" pathLength="1" d="M96 48 C80 40 64 44 50 40 M164 48 C180 40 196 44 210 40" />
        <path d="M130 30 C126.5 27 125.5 24 127 22.4 C128.3 21 129.5 21.8 130 23 C130.5 21.8 131.7 21 133 22.4 C134.5 24 133.5 27 130 30Z" fill="var(--sb-dawn)" />
      </svg>
    </div>
  )
}

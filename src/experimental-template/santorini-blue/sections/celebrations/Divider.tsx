import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Celebrations divider: an olive branch laid across a whitewashed ledge, a bract resting at its tip. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sb-divider sb-divider--olive" aria-hidden="true">
      <svg width="270" height="52" viewBox="0 0 270 52">
        <path className="sb-draw" pathLength="1" d="M10 44 H260 M24 48 H246" />
        {/* branch */}
        <path className="sb-draw" pathLength="1" d="M40 36 C80 30 120 34 160 28 C190 24 214 22 232 16" />
        {/* leaves, alternating */}
        <path className="sb-draw" pathLength="1" d="M66 33 C62 24 66 18 74 16 C74 24 72 30 66 33 Z M92 32 C96 40 92 46 84 47 C84 40 86 35 92 32 Z" />
        <path className="sb-draw" pathLength="1" d="M118 32 C114 23 118 17 126 15 C126 23 124 29 118 32 Z M146 30 C150 38 146 44 138 45 C138 38 140 33 146 30 Z" />
        <path className="sb-draw" pathLength="1" d="M172 26 C168 17 172 11 180 9 C180 17 178 23 172 26 Z M198 22 C203 29 200 36 192 38 C191 31 193 26 198 22 Z" />
        {/* olives */}
        <path className="sb-draw" pathLength="1" d="M106 36 m-3 0 a3 4 0 1 0 6 0 a3 4 0 1 0 -6 0 M160 32 m-3 0 a3 4 0 1 0 6 0 a3 4 0 1 0 -6 0" />
        <path d="M238 14 C233.5 10 232.5 6 234.5 4 C236.2 2.4 237.8 3.4 238.4 5 C239 3.4 240.6 2.4 242.3 4 C244.3 6 243.3 10 238.8 14Z" fill="var(--sb-dawn)" />
      </svg>
    </div>
  )
}

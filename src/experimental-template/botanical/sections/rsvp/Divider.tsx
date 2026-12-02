import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** RSVP divider: a silk ribbon knotted into a loose bow, its tails trailing into the rule, an olive leaf at each end. */
export default function RsvpDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="bt-divider bt-divider--ribbon" aria-hidden="true">
      <svg width="270" height="52" viewBox="0 0 270 52">
        <path className="bt-draw" pathLength="1" d="M135 26 C122 12 104 10 104 22 C104 32 122 32 135 26Z" />
        <path className="bt-draw" pathLength="1" d="M135 26 C148 12 166 10 166 22 C166 32 148 32 135 26Z" />
        <path className="bt-draw" pathLength="1" d="M131 23 C133 21 137 21 139 23 C140 26 139 29 135 30 C131 29 130 26 131 23Z" />
        <path className="bt-draw" pathLength="1" d="M132 29 C126 36 118 40 108 40 C90 40 70 30 30 30" />
        <path className="bt-draw" pathLength="1" d="M138 29 C144 36 152 40 162 40 C180 40 200 30 240 30" />
        <path className="bt-draw" pathLength="1" d="M134 30 C131 38 126 46 120 48 M136 30 C139 38 144 46 150 48" />
        <g className="bt-divider__leaves">
          <path d="M30 30 C22 24 14 24 10 26 C14 31 22 32 30 30Z" />
          <path d="M240 30 C248 24 256 24 260 26 C256 31 248 32 240 30Z" />
        </g>
      </svg>
    </div>
  )
}

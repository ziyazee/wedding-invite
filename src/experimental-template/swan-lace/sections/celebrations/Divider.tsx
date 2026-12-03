import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Celebrations divider: a silk ribbon tied in a bow, its tails trailing, a hairline running out each side. */
export default function CelebrationsDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="sw-divider" aria-hidden="true">
      <svg width="280" height="52" viewBox="0 0 280 52">
        <path className="sw-draw" pathLength="1" d="M10 18 H96" />
        <path className="sw-draw" pathLength="1" d="M184 18 H270" />
        {/* loops */}
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M140 20 C124 4 100 6 104 19 C108 32 128 30 140 20Z" />
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M140 20 C156 4 180 6 176 19 C172 32 152 30 140 20Z" />
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M128 17 C118 14 112 17 114 21 M152 17 C162 14 168 17 166 21" style={{ opacity: 0.7 }} />
        {/* knot */}
        <path className="sw-draw" pathLength="1" d="M135 15 H145 V25 H135Z" />
        {/* tails */}
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M137 25 C132 34 126 42 116 50 L125 48 L128 51 C134 42 140 34 140 27" />
        <path className="sw-draw sw-draw--blue" pathLength="1" d="M143 25 C148 34 154 42 164 50 L155 48 L152 51 C146 42 140 34 140 27" />
        <circle className="sw-fill-gold" cx="140" cy="20" r="1.8" />
      </svg>
    </div>
  )
}

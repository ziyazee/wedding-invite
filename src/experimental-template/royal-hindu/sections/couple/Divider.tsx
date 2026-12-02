import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Couple divider: an eight-petal ashtadala kamal flanked by scrolling bel creepers ending in kalasha buds. */
export default function CoupleDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="rh-divider" aria-hidden="true">
      <svg width="300" height="60" viewBox="0 0 300 60">
        <path className="rh-draw" pathLength="1" d="M124 30 C110 30 104 20 94 20 C84 20 82 34 72 34 C62 34 60 24 50 24 C40 24 38 32 30 30" />
        <path className="rh-draw" pathLength="1" d="M176 30 C190 30 196 20 206 20 C216 20 218 34 228 34 C238 34 240 24 250 24 C260 24 262 32 270 30" />
        <path className="rh-draw" pathLength="1" d="M94 20 C92 13 96 9 100 10 C99 15 97 18 94 20 M72 34 C70 41 74 45 78 44 C77 39 75 36 72 34 M206 20 C208 13 204 9 200 10 C201 15 203 18 206 20 M228 34 C230 41 226 45 222 44 C223 39 225 36 228 34" />
        <path className="rh-draw" pathLength="1" d="M30 30 C24 22 16 24 14 30 C16 36 24 38 30 30 M14 30 C10 30 8 27 6 24 M270 30 C276 22 284 24 286 30 C284 36 276 38 270 30 M286 30 C290 30 292 27 294 24" />
        <path className="rh-draw" pathLength="1" d="M150 30 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0" />
        <path className="rh-draw" pathLength="1" d="M150 24 C145 16 146 8 150 2 C154 8 155 16 150 24 M156 30 C164 25 172 26 178 30 C172 34 164 35 156 30 M150 36 C155 44 154 52 150 58 C146 52 145 44 150 36 M144 30 C136 35 128 34 122 30 C128 26 136 25 144 30" />
        <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M154.2 25.8 C157 18 162 14 169 11 C166 18 162 23 154.2 25.8 M154.2 34.2 C162 37 166 42 169 49 C162 46 157 42 154.2 34.2 M145.8 34.2 C143 42 138 46 131 49 C134 42 138 37 145.8 34.2 M145.8 25.8 C138 23 134 18 131 11 C138 14 143 18 145.8 25.8" />
        <circle className="rh-fill-sindoor" cx="150" cy="30" r="2" />
      </svg>
    </div>
  )
}

import type { SectionProps } from '../../core'
import { useDrawOnScroll } from '../../core'

/** Opening divider: two olive branches meeting at an open laurel wreath, drawn on. */
export default function OpeningDivider({ ctx }: SectionProps) {
  const ref = useDrawOnScroll<HTMLDivElement>(ctx)
  return (
    <div ref={ref} className="bt-divider bt-divider--wreath" aria-hidden="true">
      <svg width="280" height="44" viewBox="0 0 280 44">
        <path className="bt-draw" pathLength="1" d="M14 24 C50 20 86 26 122 22" />
        <path className="bt-draw" pathLength="1" d="M266 24 C230 20 194 26 158 22" />
        <g className="bt-divider__leaves">
          <path d="M44 22 C38 13 30 11 26 12 C29 18 36 22 44 22Z" />
          <path d="M62 23 C57 32 49 34 45 33 C48 27 54 24 62 23Z" />
          <path d="M82 22 C77 13 69 11 65 12 C68 18 74 22 82 22Z" />
          <path d="M102 23 C98 31 91 33 87 32 C90 27 95 24 102 23Z" />
          <path d="M236 22 C242 13 250 11 254 12 C251 18 244 22 236 22Z" />
          <path d="M218 23 C223 32 231 34 235 33 C232 27 226 24 218 23Z" />
          <path d="M198 22 C203 13 211 11 215 12 C212 18 206 22 198 22Z" />
          <path d="M178 23 C182 31 189 33 193 32 C190 27 185 24 178 23Z" />
        </g>
        <path className="bt-draw" pathLength="1" d="M137 37 C127 34 122 26 124 16 C125 12 127 9 130 7" />
        <path className="bt-draw" pathLength="1" d="M143 37 C153 34 158 26 156 16 C155 12 153 9 150 7" />
        <g className="bt-divider__leaves">
          <path d="M125 30 C120 29 117 26 117 23 C121 23 124 26 125 30Z M124 21 C119 19 117 16 118 13 C121 14 124 17 124 21Z M127 13 C124 9 124 6 126 4 C128 6 129 9 127 13Z" />
          <path d="M155 30 C160 29 163 26 163 23 C159 23 156 26 155 30Z M156 21 C161 19 163 16 162 13 C159 14 156 17 156 21Z M153 13 C156 9 156 6 154 4 C152 6 151 9 153 13Z" />
        </g>
        <circle className="bt-fill-gold" cx="140" cy="38" r="1.8" />
      </svg>
    </div>
  )
}

/* Kerala Dawn (Malayali Vivaham) — theme: nocturnal-to-sunrise tokens, fonts and CSS prefix.
   The prefix is baked into styles/*.css and each section's css (`.kd-*`, `--kd-*`). */

export const PREFIX = 'kd'

export const tokens = {
  /* surfaces: river-night teal, pre-dawn sky, dark-moss & rosewood poomukham card */
  bg: '#081713',
  bgDeep: '#050D0B',
  bgElevated: '#10261E',
  bgPandal: '#143023',
  bgMorning: '#1A3B29',
  /* kasavu zari and nilavilakku brass (gold & goldBright clear WCAG AA on dark moss) */
  gold: '#D8A944',
  goldBright: '#F0CA72',
  goldDim: '#B99754',
  goldDeep: '#7D5C1F',
  /* ink: kasavu handloom ivory and warm zari cream, never stark #FFFFFF */
  text: '#F6F0E2',
  textSoft: '#EAD8AC',
  textMuted: '#CAB996',
  textDim: '#9E8F6E',
  /* atmosphere: prabhatham sunrise amber, kumkumam, nilavilakku wick flame */
  dawn: '#E8A355',
  ember: '#C95A38',
  lamp: '#FFD67B',
  /* Kerala botanicals & craft accents */
  emerald: '#24583D',
  emeraldLight: '#5FA36E',
  kuruthola: '#B8CA58',
  lotus: '#E595A6',
  ivory: '#FCF7EA',
  rosewood: '#2B160C',
  sunriseInk: '#351B0E',
  sunriseMuted: '#5C3419',
  /* functional */
  line: 'rgba(216, 169, 68, 0.28)',
  lineStrong: 'rgba(216, 169, 68, 0.58)',
  error: '#F08C73',
  success: '#7CC992',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  /** Lyric high-contrast serif echoing chased brass and fine kasavu zari threads. */
  display: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
  /** Contemporary warm sans-serif for crisp legibility on nocturnal-to-emerald grounds. */
  body: "'Outfit', -apple-system, BlinkMacSystemFont, sans-serif",
  /** Ceremonial capitals for dates, tharavad labels, and action pills. */
  caps: "'Marcellus', 'Cormorant Garamond', Georgia, serif",
  /** Live Malayalam only: Harih Shree invocation and section eyebrows. Never tracked or split. */
  malayalam: "'Noto Serif Malayalam', serif",
  /** Loaded by ThemeRoot via <link>. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Marcellus&family=Noto+Serif+Malayalam:wght@400;600&family=Outfit:wght@300;400;500&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --kd-bg, --kd-gold-bright, --kd-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  vars[`--${t.prefix}-font-caps`] = t.fonts.caps
  vars[`--${t.prefix}-font-malayalam`] = t.fonts.malayalam
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

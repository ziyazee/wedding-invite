/* Sage Garden Nikah — theme: tokens, fonts and the CSS prefix.
   The prefix is baked into styles/*.css and each section's css (`.sgn-*`, `--sgn-*`).
   Sunlit lime plaster, olive-sage lacquer and brushed antique brass. */

export const PREFIX = 'sgn'

export const tokens = {
  /* surfaces: lime plaster, honed limestone, silk ivory */
  bg: '#F6F2EA',
  bgDeep: '#EDE5D6',
  bgElevated: '#FBF9F4',
  /* antique brass scale */
  gold: '#9A7840',
  goldBright: '#C5A56A',
  goldDim: '#8B6D3B',
  goldDeep: '#785C32',
  /* olive-umber ink */
  text: '#2F3A27',
  textSoft: '#46533B',
  textMuted: '#626E56',
  textDim: '#848D78',
  /* garden atmosphere */
  sage: '#667538',
  sageDeep: '#4E5B31',
  sageMist: '#8A9679',
  celadon: '#B9C2A6',
  jasmine: '#FFFDF6',
  blush: '#F5DFB0',
  /* functional */
  line: 'rgba(154, 120, 64, 0.24)',
  lineStrong: 'rgba(120, 92, 50, 0.48)',
  error: '#A2463A',
  success: '#667538',
  /* shape + motion */
  radius: '3px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'Plus Jakarta Sans', system-ui, sans-serif",
  caps: "'Cinzel', 'Cormorant Garamond', serif",
  arabic: "'Amiri', 'Noto Naskh Arabic', serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cinzel:wght@400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --sgn-bg, --sgn-gold-bright, --sgn-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  vars[`--${t.prefix}-font-caps`] = t.fonts.caps
  vars[`--${t.prefix}-font-arabic`] = t.fonts.arabic
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

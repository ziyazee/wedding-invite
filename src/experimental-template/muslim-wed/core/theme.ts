/* Muslim Wed — theme: Makrana ivory, celadon fresco, zardozi gold and cypress ink.
   The prefix is baked into styles/*.css and each section's css (`.mw-*`, `--mw-*`). */

export const PREFIX = 'mw'

export const tokens = {
  /* surfaces: Makrana marble, parchment dado, polished alabaster */
  bg: '#f6f2e8',
  bgDeep: '#ece6d6',
  bgElevated: '#fbf9f4',
  /* zardozi gold scale */
  gold: '#9e7b38',
  goldBright: '#c6a45e',
  goldDim: '#866830',
  goldDeep: '#5a4318',
  /* cypress ink */
  text: '#1e2d22',
  textSoft: '#2e4032',
  textMuted: '#536354',
  textDim: '#748272',
  /* courtly accents */
  dawn: '#c98e82', // gulab blush
  ember: '#a85844', // parchin kari carnelian
  teal: '#2d4736', // imperial cypress
  lamp: '#f3d999', // shama candle
  sage: '#98a082', // celadon fresco, sampled from the Opening wall
  pearl: '#efe9dc',
  /* functional */
  line: 'rgba(158, 123, 56, 0.3)',
  lineStrong: 'rgba(158, 123, 56, 0.58)',
  error: '#a6402f',
  success: '#3f6b4a',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'Plus Jakarta Sans', system-ui, sans-serif",
  /** Naskh for Quranic text only. Never letter-spaced, never split per glyph. */
  arabic: "'Amiri', 'Scheherazade New', serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --mw-bg, --mw-gold-bright, --mw-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  vars[`--${t.prefix}-font-arabic`] = t.fonts.arabic
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

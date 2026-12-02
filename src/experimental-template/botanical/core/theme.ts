/* Botanical — theme: tokens, fonts and the CSS prefix.
   Cotton-rag paper, walnut ink, antique-gold wax and warm olive. Every green keeps G > B
   so chroma-keyed assets and sprites never drift toward the key blue. */

export const PREFIX = 'bt'

export const tokens = {
  /* surfaces */
  bg: '#F3EDE4',
  bgDeep: '#EAE2D5',
  bgElevated: '#FAF6EF',
  bgVellum: '#EFE7DA',
  sanctuary: '#363F28',
  /* antique gold */
  gold: '#6B5636',
  goldBright: '#B89958',
  goldDim: '#9C8048',
  goldDeep: '#5E4A24',
  pollen: '#D8BE82',
  /* ink */
  text: '#3A2B1D',
  textSoft: '#4E3B29',
  textMuted: '#5E5340',
  textDim: '#7A6D58',
  head: '#635032',
  olive: '#3E4624',
  /* garden */
  sage: '#6E7F46',
  sageDeep: '#4B5538',
  linen: '#788456',
  petal: '#FBF8F0',
  cream: '#FAF7F0',
  blush: '#E3C9A2',
  /* golden-core names, mapped onto this palette */
  dawn: '#E3C9A2',
  ember: '#C9AE74',
  teal: '#4B5538',
  lamp: '#F2DFB6',
  /* functional */
  line: 'rgba(184, 153, 88, 0.38)',
  lineStrong: 'rgba(156, 128, 72, 0.62)',
  error: '#9B3B2A',
  success: '#4B5538',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'Libre Baskerville', Georgia, serif",
  script: "'Imperial Script', 'Pinyon Script', cursive",
  arabic: "'Amiri', 'Scheherazade New', serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Imperial+Script&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Pinyon+Script&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --bt-bg, --bt-gold-bright, --bt-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  for (const [k, v] of Object.entries(t.fonts)) if (k !== 'href') vars[`--${t.prefix}-font-${k}`] = v
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

/* Emerald Parchment — theme: "Malabar Lantern Night".
   Velvet bottle-green sampled from the opening film, antique brass, ivory capped at the film's
   warmest cream (no pure white anywhere). The prefix is baked into styles and section css. */

export const PREFIX = 'ep'

export const tokens = {
  /* surfaces */
  bg: '#0B1A12',
  bgDeep: '#050D08',
  bgElevated: '#12261B',
  emerald: '#1D4D38',
  jewel: '#2F7A5A',
  /* brass scale */
  gold: '#C9A06A',
  goldBright: '#E4C48C',
  goldDim: '#93703F',
  goldDeep: '#573F22',
  /* text */
  text: '#F3DAB9',
  textSoft: '#E6CCA6',
  textMuted: '#BFA889',
  textDim: '#8E7C63',
  /* atmosphere */
  lamp: '#FFD58A',
  ember: '#E0A15A',
  dawn: '#D9A86A',
  teal: '#1D4D38',
  henna: '#6E8B3D',
  mylanchi: '#8A3B1F',
  rose: '#B9786A',
  /* opening ink, on the film's parchment */
  ink: '#1E3A2B',
  sepia: '#4A3520',
  /* functional */
  line: 'rgba(201, 160, 106, 0.28)',
  lineStrong: 'rgba(201, 160, 106, 0.6)',
  error: '#E08A6A',
  success: '#8FB07A',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  display: "'Gilda Display', 'Cormorant Garamond', Georgia, serif",
  body: "'Newsreader', Georgia, serif",
  arabic: "'Amiri', 'Scheherazade New', serif",
  ruqaa: "'Aref Ruqaa', 'Amiri', serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Gilda+Display&family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&family=Amiri:wght@400;700&family=Aref+Ruqaa:wght@400;700&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --ep-bg, --ep-gold-bright, --ep-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  vars[`--${t.prefix}-font-arabic`] = t.fonts.arabic
  vars[`--${t.prefix}-font-ruqaa`] = t.fonts.ruqaa
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

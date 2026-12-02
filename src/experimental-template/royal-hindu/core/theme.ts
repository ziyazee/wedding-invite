/* Royal Hindu (Shubh Vivah) — theme: tokens, fonts and the CSS prefix.
   The prefix is baked into styles/*.css and each section's css (`.rh-*`, `--rh-*`).
   To re-skin as a new template, change the tokens/fonts here; to rename the prefix,
   find/replace `rh-` across this folder (see the new-template skill). */

export const PREFIX = 'rh'

export const tokens = {
  /* surfaces: ivory silk, sandalwood and palace lime-wash at godhuli */
  bg: '#F6ECDA',
  bgDeep: '#EAD8B8',
  bgElevated: '#FBF4E6',
  /* temple brass (gold is the text-safe bronze; goldBright and shimmer are accents) */
  gold: '#8A5E1A',
  goldBright: '#C9963B',
  goldDim: '#E6C274',
  goldDeep: '#5E3F12',
  /* ink: kattha and rosewood, never black */
  text: '#2D1610',
  textSoft: '#4E261C',
  textMuted: '#734737',
  textDim: '#946854',
  /* atmosphere: saffron dusk, sindoor, haldi lamp-light, pond foliage */
  dawn: '#D96B27',
  ember: '#9E1B24',
  teal: '#3D683C',
  lamp: '#E0A628',
  /* royal palette */
  sindoor: '#9E1B24',
  alta: '#6B1119',
  glow: '#FFE49E',
  lotus: '#D67484',
  sandstone: '#B55A38',
  dusk: '#261114',
  ivory: '#FBF4E6',
  /* functional */
  line: 'rgba(138, 94, 26, 0.30)',
  lineStrong: 'rgba(138, 94, 26, 0.62)',
  error: '#9E1B24',
  success: '#3D683C',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  /** High-contrast court serif for names and titles. */
  display: "'Playfair Display', Georgia, serif",
  body: "'Crimson Pro', Georgia, serif",
  /** Inscriptional caps for eyebrows, dates and labels. */
  caps: "'Forum', 'Crimson Pro', Georgia, serif",
  /** Devanagari for the shlokas and Hindi lines. Never letter-spaced. */
  deva: "'Tiro Devanagari Sanskrit', 'Noto Serif Devanagari', serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400&family=Forum&family=Playfair+Display:ital,wght@0,500;0,600;1,400;1,500&family=Tiro+Devanagari+Sanskrit:ital@0;1&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --rh-bg, --rh-gold-bright, --rh-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  vars[`--${t.prefix}-font-caps`] = t.fonts.caps
  vars[`--${t.prefix}-font-deva`] = t.fonts.deva
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

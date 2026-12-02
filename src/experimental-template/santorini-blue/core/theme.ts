/* Santorini Blue — theme: tokens, fonts and the CSS prefix.
   Sun-washed lime plaster, Aegean ink, cobalt glaze, bougainvillea and olive.
   The "gold" scale keeps its token names for the shared core, but carries the cobalt glaze here. */

export const PREFIX = 'sb'

export const tokens = {
  /* surfaces: alabaster paper, sun-shaded lime, fresh whitewash */
  bg: '#faf8f3',
  bgDeep: '#f3efe6',
  bgElevated: '#ffffff',
  /* cobalt glaze scale (named gold for the shared core) */
  gold: '#2b5b84',
  goldBright: '#3e7fc4',
  goldDim: '#5e8bb5',
  goldDeep: '#13315c',
  /* Aegean ink */
  text: '#13315c',
  textSoft: '#1b4370',
  textMuted: '#4a5f7a',
  textDim: '#6e7e92',
  /* atmosphere */
  dawn: '#d85a7f',
  ember: '#c94a6e',
  teal: '#1f4e9c',
  lamp: '#b69256',
  olive: '#8a9a78',
  sea: '#a9c8e2',
  /* functional */
  line: 'rgba(43, 91, 132, 0.22)',
  lineStrong: 'rgba(19, 49, 92, 0.45)',
  error: '#b2306e',
  success: '#4e5b3f',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'Jost', system-ui, sans-serif",
  script: "'Pinyon Script', 'Cormorant Garamond', cursive",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@300;400;500&family=Pinyon+Script&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --sb-bg, --sb-gold-bright, --sb-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  vars[`--${t.prefix}-font-script`] = t.fonts.script
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

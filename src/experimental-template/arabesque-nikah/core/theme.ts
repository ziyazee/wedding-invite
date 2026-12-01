/* Golden — theme: tokens, fonts and the CSS prefix.
   The prefix is baked into styles/*.css and each section's css (`.an-*`, `--an-*`).
   To re-skin as a new template, change the tokens/fonts here; to rename the prefix,
   find/replace `an-` across this folder (see the new-template skill). */

export const PREFIX = 'an'

export const tokens = {
  /* surfaces */
  bg: '#123d40',
  bgDeep: '#102d30',
  bgElevated: '#1e494a',
  /* gold scale */
  gold: '#c59f6c',
  goldBright: '#e6c899',
  goldDim: '#b08a51',
  goldDeep: '#745a36',
  /* text */
  text: '#f5ebda',
  textSoft: '#efdfc7',
  textMuted: '#dfd1be',
  textDim: '#c4b6a5',
  /* atmosphere (kerala-dawn warmth) */
  dawn: '#ce9899',
  ember: '#a85f67',
  teal: '#29585a',
  lamp: '#f3d6a5',
  /* functional */
  line: 'rgba(176, 138, 81, 0.28)',
  lineStrong: 'rgba(176, 138, 81, 0.55)',
  error: '#e8665a',
  success: '#6aaf6a',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  body: "'Source Sans 3', system-ui, sans-serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Source+Sans+3:wght@300;400;500;600&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --an-bg, --an-gold-bright, --an-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

/* Swan Lace — theme: tokens, fonts and the CSS prefix.
   Powder-blue silk, ivory paper, pearl and a hairline of champagne. Light theme throughout.
   The prefix is baked into styles/*.css and each section's css (`.sw-*`, `--sw-*`). */

export const PREFIX = 'sw'

export const tokens = {
  /* surfaces: ivory paper */
  bg: '#f7f1e7',
  bgDeep: '#efe6d8',
  bgElevated: '#fbf7f0',
  /* champagne hairlines (kept under the golden "gold" names so shared helpers resolve) */
  gold: '#b8996a',
  goldBright: '#caa972',
  goldDim: '#9b8157',
  goldDeep: '#6e5a3a',
  /* text: slate ink on ivory */
  text: '#34506f',
  textSoft: '#46627f',
  textMuted: '#6a839d',
  textDim: '#93a5b8',
  /* silk palette */
  powder: '#b9d0e6',
  mist: '#8fb0d0',
  pearl: '#ece3d4',
  blush: '#d9b9ae',
  /* atmosphere aliases used by particles */
  dawn: '#d9b9ae',
  ember: '#8fb0d0',
  teal: '#b9d0e6',
  lamp: '#fff8ea',
  /* functional */
  line: 'rgba(52, 80, 111, 0.16)',
  lineStrong: 'rgba(184, 153, 106, 0.6)',
  error: '#b4665c',
  success: '#6d9a7c',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  display: "'Bodoni Moda', 'Cormorant Garamond', Georgia, serif",
  script: "'Pinyon Script', 'Snell Roundhand', cursive",
  body: "'EB Garamond', Georgia, serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Pinyon+Script&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --sw-bg, --sw-powder, --sw-font-display, ... */
export function themeVars(t: Theme = theme): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [k, v] of Object.entries(t.tokens)) vars[`--${t.prefix}-${kebab(k)}`] = v
  vars[`--${t.prefix}-font-display`] = t.fonts.display
  vars[`--${t.prefix}-font-script`] = t.fonts.script
  vars[`--${t.prefix}-font-body`] = t.fonts.body
  return vars
}

/** CSS colour for a token name, with a fallback to a raw colour string. */
export function colorVar(t: Theme, name: string | undefined): string {
  if (!name) return `var(--${t.prefix}-gold)`
  return name in t.tokens ? `var(--${t.prefix}-${kebab(name)})` : name
}

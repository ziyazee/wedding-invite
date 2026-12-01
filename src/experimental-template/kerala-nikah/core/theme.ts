/* Kerala Nikah (Mappila tharavadu) — theme: tokens, fonts and the CSS prefix.
   The prefix is baked into styles/*.css and each section's css (`.kn-*`, `--kn-*`).
   To re-skin as a new template, change the tokens/fonts here; to rename the prefix,
   find/replace `kn-` across this folder (see the new-template skill). */

export const PREFIX = 'kn'

export const tokens = {
  /* surfaces: chunam shell-lime ivory, neriyathu handloom cream, aged lime-wash shade */
  bg: '#FBF6EC',
  bgDeep: '#F3EAD8',
  bgElevated: '#FFFBF2',
  /* kasavu zari and vettila brass (gold is the text-safe patinated brass; goldBright is the zari) */
  gold: '#856118',
  goldBright: '#C89B3C',
  goldDim: '#E4D4B8',
  goldDeep: '#5C430F',
  /* ink: veeti rosewood and thengu-canopy green, never black */
  text: '#2A1A12',
  textSoft: '#103B24',
  textMuted: '#4C2F1E',
  textDim: '#7A5E48',
  /* atmosphere: kayal sunset, lantern amber, sulaimani honey */
  dawn: '#E59A46',
  ember: '#9E472A',
  lamp: '#F2B25C',
  honey: '#C87228',
  /* heritage palette: palakka emerald, chenkallu laterite, mulla jasmine */
  emerald: '#1B5E3A',
  emeraldDeep: '#103B24',
  laterite: '#9E472A',
  teak: '#4C2F1E',
  ivory: '#FFFDF8',
  mulla: '#FFF9EB',
  /* functional */
  line: 'rgba(133, 97, 24, 0.30)',
  lineStrong: 'rgba(133, 97, 24, 0.60)',
  error: '#9E472A',
  success: '#1B5E3A',
  /* shape + motion */
  radius: '2px',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const

export const fonts = {
  /** Literary high-contrast serif for names and titles, an old Calicut press. */
  display: "'Cormorant Garamond', 'Times New Roman', serif",
  body: "'Lora', Georgia, serif",
  /** Engraved capitals for eyebrows, dates and labels. */
  caps: "'Marcellus', 'Lora', Georgia, serif",
  /** Live Arabic only: Bismillah, Ma sha Allah, the nikah dua. Never tracked, never split. */
  arabic: "'Scheherazade New', 'Amiri', 'Noto Naskh Arabic', serif",
  /** Loaded by ThemeRoot. Never @import from CSS. */
  href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Lora:ital,wght@0,400;0,500;1,400&family=Marcellus&family=Scheherazade+New:wght@400;700&display=swap',
} as const

export const theme = { prefix: PREFIX, tokens, fonts }
export type Theme = typeof theme
export type TokenName = keyof typeof tokens

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)

/** Inline CSS variables for the page root: --kn-bg, --kn-gold-bright, --kn-font-display, ... */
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

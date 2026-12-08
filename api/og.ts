import type { IncomingMessage, ServerResponse } from 'node:http'
import React from 'react'
import sharp from 'sharp'
import { ImageResponse } from '@vercel/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

// Bundle the artwork and fonts to avoid HTTP requests through bot protection.
async function previewAssets() {
  const [background, regular, italic, dateFont] = await Promise.all([
    readFile(join(process.cwd(), 'public/og-background-optimized.jpg')),
    readFile(join(process.cwd(), 'public/templates/secret-garden/assets/cormorant-garamond-latin-400-normal-B7YtguxJ.woff')),
    readFile(join(process.cwd(), 'public/templates/secret-garden/assets/cormorant-garamond-latin-300-italic-DRnsRYID.woff')),
    readFile(join(process.cwd(), 'node_modules/@vercel/og/dist/noto-sans-v27-latin-regular.ttf')),
  ])
  return {
    background: `data:image/jpeg;base64,${background.toString('base64')}`,
    regular: Uint8Array.from(regular).buffer,
    italic: Uint8Array.from(italic).buffer,
    dateFont: Uint8Array.from(dateFont).buffer,
  }
}

/** A template-specific card. Ornaments are baked into the artwork; text stays
 * in the clear column `left..left+width`. Vertical positions are in card px. */
type CardTheme = {
  background: string
  /** Optional 9:16 artwork panel at the right; the card backdrop fills the rest. */
  panel?: { left: number; width: number }
  /** TTF/WOFF for the names; omitted themes use the bundled serif. */
  nameFont?: string
  nameSize: { max: number; min: number; scale: number }
  left: number
  width: number
  backdrop: string
  main: string
  accent: string
  kicker: { top: number; size: number; spacing: number }
  first: { top: number; height: number }
  joiner: { top: number; height: number; size: number }
  second: { top: number; height: number }
  date: { top: number; size: number }
  celebrations: { top: number; size: number; small: number }
  company: { top: number; alone: number; size: number }
}

const CARD_THEMES: Record<number, CardTheme> = {
  // Embroidered Garden: wisteria above, roses at the lower corners.
  6: {
    background: 'public/og-embroidered-garden.jpg',
    nameSize: { max: 92, min: 40, scale: 880 },
    left: 370,
    width: 460,
    backdrop: '#f4f0e8',
    main: '#5a6340',
    accent: '#94687e',
    kicker: { top: 128, size: 20, spacing: 5 },
    first: { top: 156, height: 110 },
    joiner: { top: 266, height: 46, size: 46 },
    second: { top: 310, height: 110 },
    date: { top: 438, size: 26 },
    celebrations: { top: 478, size: 26, small: 22 },
    company: { top: 516, alone: 486, size: 20 },
  },
  // Pearl: gold crown at the top, ginkgo leaves in two corners.
  19: {
    background: 'public/og-pearl.jpg',
    nameFont: 'public/templates/pearl/fonts/imperial-script.ttf',
    nameSize: { max: 118, min: 44, scale: 1000 },
    left: 290,
    width: 620,
    backdrop: '#f3eadf',
    main: '#765b3f',
    accent: '#9a7b5c',
    kicker: { top: 92, size: 24, spacing: 6 },
    first: { top: 128, height: 130 },
    joiner: { top: 252, height: 50, size: 52 },
    second: { top: 298, height: 130 },
    date: { top: 446, size: 30 },
    celebrations: { top: 488, size: 30, small: 24 },
    company: { top: 528, alone: 500, size: 24 },
  },
  // Kerala Dawn: the lamp-lit mandapam from the opening film, shown as a whole 9:16 panel on the right.
  20: {
    background: 'public/templates/kerala-dawn/opening-lit.jpg',
    panel: { left: 846, width: 354 },
    nameSize: { max: 96, min: 44, scale: 900 },
    left: 56,
    width: 720,
    backdrop: '#081713',
    main: '#F5EFE0',
    accent: '#E8B84A',
    kicker: { top: 118, size: 20, spacing: 5 },
    first: { top: 146, height: 110 },
    joiner: { top: 258, height: 46, size: 40 },
    second: { top: 302, height: 110 },
    date: { top: 432, size: 26 },
    celebrations: { top: 474, size: 24, small: 20 },
    company: { top: 514, alone: 484, size: 20 },
  },
  // Generated artwork cards (`public/og-{name}.jpg`, ornaments at the edges, calm centre).
  // `left`/`width` is the clear text column for each artwork.
  1: artTheme('royal-grace', { backdrop: '#f4ede0', main: '#4f5a43', accent: '#8b7a4a', left: 270, width: 600 }),
  2: artTheme('majestic', { backdrop: '#f2e3d6', main: '#6b4a3a', accent: '#a98354', left: 300, width: 600 }),
  // The kalash hangs at top centre, so the whole stack starts lower.
  3: artTheme('a-timeless-union', {
    backdrop: '#f6ead4', main: '#7a1f1f', accent: '#b8741a', left: 280, width: 640,
    kicker: { top: 146, size: 20, spacing: 5 },
    first: { top: 172, height: 100 },
    joiner: { top: 270, height: 44, size: 44 },
    second: { top: 310, height: 100 },
    date: { top: 424, size: 26 },
    celebrations: { top: 462, size: 24, small: 20 },
    company: { top: 504, alone: 476, size: 20 },
  }),
  4: artTheme('mandap-at-dusk', { backdrop: '#f3c9a9', main: '#5a2b1a', accent: '#9c4a22', left: 270, width: 660 }),
  5: artTheme('secret-garden', { backdrop: '#d4dcc3', main: '#3f5238', accent: '#8a7440', left: 310, width: 560 }),
  7: artTheme('bloom', { backdrop: '#f8d9d0', main: '#7a3a45', accent: '#b0705a', left: 320, width: 520, company: { top: 534, alone: 500, size: 20 } }),
  8: artTheme('the-artful-love-story', { backdrop: '#fbf1dc', main: '#6e1f3a', accent: '#a8741f', left: 270, width: 660 }),
  9: artTheme('maroon-letter', { backdrop: '#3a0a12', main: '#f6e7c8', accent: '#e0b35c', left: 260, width: 680 }),
  10: artTheme('emerald-parchment', { backdrop: '#0f2a1d', main: '#f3ead2', accent: '#d9b45a' }),
  11: artTheme('royal-jodhpur', { backdrop: '#0e1c40', main: '#f4ecd6', accent: '#e1b866' }),
  12: artTheme('destination-wedding', { backdrop: '#173c2b', main: '#f3e8c8', accent: '#e0b860', left: 260, width: 680 }),
  13: artTheme('raabta', { backdrop: '#0f1c3a', main: '#f4ecd8', accent: '#e0bd6b', left: 260, width: 680 }),
  14: artTheme('qubool', { backdrop: '#2f2016', main: '#f1e3c4', accent: '#d2a24f' }),
  15: artTheme('mangal', { backdrop: '#9b1319', main: '#fff1d6', accent: '#ffd27a', left: 340, width: 520, company: { top: 534, alone: 500, size: 20 } }),
  16: artTheme('viah', { backdrop: '#c2104f', main: '#fff3dc', accent: '#ffd36b', left: 280, width: 640 }),
  17: artTheme('tajmahal', { backdrop: '#0f1b3a', main: '#f3ecd9', accent: '#e0bf78', left: 260, width: 680 }),
  18: artTheme('kerala', { backdrop: '#0f2a1b', main: '#f6efdc', accent: '#e3bf6a', left: 280, width: 600 }),
  21: artTheme('punjabi-heritage', { backdrop: '#f6e8cf', main: '#6d1d2a', accent: '#a8641a', left: 300, width: 520, company: { top: 534, alone: 500, size: 20 } }),
  22: artTheme('arabesque-nikah', { backdrop: '#0f3b44', main: '#f5ecd6', accent: '#e1bf7c', left: 260, width: 640 }),
  // Temple-border bands top and bottom: keep the text between them.
  23: artTheme('tamil-wedding', {
    backdrop: '#f6ead2', main: '#7a1a1f', accent: '#a8741f', left: 250, width: 700,
    kicker: { top: 124, size: 20, spacing: 5 },
    first: { top: 150, height: 104 },
    joiner: { top: 254, height: 44, size: 44 },
    second: { top: 294, height: 104 },
    date: { top: 414, size: 26 },
    celebrations: { top: 452, size: 24, small: 20 },
    company: { top: 496, alone: 466, size: 20 },
  }),
  24: artTheme('botanical', { backdrop: '#f5eddf', main: '#4a5a3d', accent: '#8d7436', left: 260, width: 640 }),
  25: artTheme('muslim-royal', { backdrop: '#f4efe4', main: '#1c5a43', accent: '#a8863a', left: 280, width: 640 }),
  26: artTheme('punjabi-wedding', { backdrop: '#fbe9e4', main: '#7b3347', accent: '#b0703a', left: 250, width: 700 }),
  27: artTheme('royal-hindu', { backdrop: '#f3e5c8', main: '#6b3a1b', accent: '#a8741f', left: 280, width: 620 }),
  // The painted Santorini scene fills the left third, so text sits right of centre.
  28: artTheme('santorini-blue', { backdrop: '#f9f7f1', main: '#1d4f8c', accent: '#c2306f', left: 470, width: 420, nameSize: { max: 96, min: 40, scale: 640 } }),
  29: artTheme('darwaza', { backdrop: '#0b0906', main: '#f3e6c4', accent: '#d9ad55', left: 260, width: 680 }),
  30: artTheme('crimson-scroll', { backdrop: '#f6e4da', main: '#7a1a1f', accent: '#b8741f', left: 260, width: 680 }),
}

/** Centred card over generated artwork; most themes only choose colours and a text column. */
function artTheme(file: string, over: Partial<CardTheme> & Pick<CardTheme, 'backdrop' | 'main' | 'accent'>): CardTheme {
  return {
    background: `public/og-${file}.jpg`,
    nameSize: { max: 100, min: 44, scale: 900 },
    left: 240,
    width: 720,
    kicker: { top: 118, size: 22, spacing: 5 },
    first: { top: 148, height: 110 },
    joiner: { top: 258, height: 46, size: 46 },
    second: { top: 300, height: 110 },
    date: { top: 428, size: 28 },
    celebrations: { top: 470, size: 26, small: 22 },
    company: { top: 514, alone: 486, size: 22 },
    ...over,
  }
}

/** Opening stills (relative to the project root) and sample backdrop colours for every
 * template without hand-made card artwork. Each becomes a 9:16 panel like Kerala Dawn's.
 * Mirrors `designs` in src/invitations/model.ts; kept here so this entry stays self-contained. */
const PANEL_CARDS: Record<number, { image: string; color: string }> = {
  1: { image: 'public/templates/royal-grace/opening-poster.jpg', color: '#8b9274' },
  2: { image: 'public/templates/majestic/assets/hero-poster-DkA1j00-.jpg', color: '#e9dfca' },
  3: { image: 'public/templates/a-timeless-union/timeless-union-opening.jpg', color: '#f8f2e9' },
  4: { image: 'public/templates/mandap-at-dusk/preview.jpg', color: '#d19b72' },
  5: { image: 'public/templates/secret-garden/assets/opened.jpg', color: '#d6d8c3' },
  7: { image: 'public/templates/bloom/assets/welcome-flowers-Dy0evJgO.webp', color: '#e9c9bd' },
  8: { image: 'public/templates/the-artful-love-story/assets/zBRd2fZShor1nxxKvdVKhKU.png', color: '#fbf5ed' },
  9: { image: 'public/templates/maroon-letter/demo.webp', color: '#31090e' },
  10: { image: 'public/templates/emerald-parchment/demo.webp', color: '#0f1e16' },
  11: { image: 'public/templates/shaadipath-t02/assets/layers/Herp Palace.webp', color: '#0d1b3e' },
  12: { image: 'public/templates/destination-wedding/wedding/background_gate.webp', color: '#1a3a2a' },
  13: { image: 'public/templates/raabta/assets/mosque-scene.webp', color: '#1b2838' },
  14: { image: 'public/templates/qubool/assets/gate/00-gate.webp', color: '#2a1f1a' },
  15: { image: 'public/templates/mangal/assets/gate/00-gate-p.webp', color: '#8B1A1A' },
  16: { image: 'public/templates/viah/assets/gate/00-gate-p.webp', color: '#c2185b' },
  17: { image: 'public/templates/tajmahal/assets/opening-poster.jpg', color: '#101a30' },
  18: { image: 'public/templates/kerala/assets/opening-poster.jpg', color: '#0a1a0f' },
  21: { image: 'public/templates/punjabi-heritage/opening-near.webp', color: '#F3E4C6' },
  22: { image: 'public/templates/arabesque-nikah/opening-courtyard.webp', color: '#123d40' },
  23: { image: 'public/templates/tamil-wedding/opening-poster.jpg', color: '#f2ead9' },
  24: { image: 'public/templates/botanical/opening-botanical-plate.jpg', color: '#f3ede4' },
  25: { image: 'public/templates/muslim-royal/opening-far.jpg', color: '#f6eedc' },
  26: { image: 'public/templates/punjabi-wedding/opening-poster.jpg', color: '#fdf6f4' },
  27: { image: 'public/templates/royal-hindu/opening-far-sarovar.jpg', color: '#f6ecda' },
  28: { image: 'public/templates/santorini-blue/opening-caldera-scene.jpg', color: '#faf8f3' },
  29: { image: 'public/templates/darwaza/mahal-bg.webp', color: '#0d0b07' },
  30: { image: 'public/templates/crimson-scroll/crimson-scroll-bg.jpg', color: '#1a0808' },
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Same layout as Kerala Dawn: opening still on the right, names on the backdrop. Text colours
 * are picked for contrast against the backdrop, so every template stays legible. */
function panelTheme(template: number): CardTheme | undefined {
  const card = PANEL_CARDS[template]
  if (!card) return undefined
  const light = '#F5EFE0'
  const dark = '#2B241D'
  const onDark = contrastRatio(card.color, light) >= contrastRatio(card.color, dark)
  return {
    background: card.image,
    panel: { left: 846, width: 354 },
    nameSize: { max: 96, min: 44, scale: 900 },
    left: 56,
    width: 720,
    backdrop: card.color,
    main: onDark ? light : dark,
    accent: onDark ? '#E8B84A' : '#7A5A2E',
    kicker: { top: 118, size: 20, spacing: 5 },
    first: { top: 146, height: 110 },
    joiner: { top: 258, height: 46, size: 40 },
    second: { top: 302, height: 110 },
    date: { top: 432, size: 26 },
    celebrations: { top: 474, size: 24, small: 20 },
    company: { top: 514, alone: 484, size: 20 },
  }
}

/** Bundled file first; some stills sit outside the `includeFiles` globs, so fall back to the site. */
async function loadImage(path: string, origin: string): Promise<Buffer | null> {
  try {
    return await readFile(join(process.cwd(), path))
  } catch {
    // Not bundled; try the deployed copy.
  }
  try {
    const response = await fetch(new URL(encodeURI(path.replace(/^public/, '')), origin), { signal: AbortSignal.timeout(4000) })
    if (response.ok) return Buffer.from(await response.arrayBuffer())
  } catch {
    // Caller falls back to the shared card.
  }
  return null
}

async function themeAssets(theme: CardTheme, origin: string) {
  const [source, nameFont] = await Promise.all([
    loadImage(theme.background, origin),
    theme.nameFont ? readFile(join(process.cwd(), theme.nameFont)) : null,
  ])
  if (!source) return null
  let background = source
  // Stills may be webp/png or any size, and generated art is 16:9; satori needs JPEG at the card's ratio.
  try {
    background = theme.panel
      ? await sharp(source).resize(theme.panel.width * 2, 1260, { fit: 'cover', position: 'attention' }).jpeg({ quality: 84, mozjpeg: true }).toBuffer()
      : await sharp(source).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 90, mozjpeg: true }).toBuffer()
  } catch {
    return null
  }
  return {
    background: `data:image/jpeg;base64,${background.toString('base64')}`,
    nameFont: nameFont ? Uint8Array.from(nameFont).buffer : null,
  }
}

type CardText = {
  firstName: string
  secondName: string
  weddingDate: string
  celebrationNames: string[]
  companyName: string
}

function themedCard(theme: CardTheme, text: CardText, background: string) {
  const el = React.createElement
  const { left, width, main, accent } = theme
  const celebrationText = text.celebrationNames.length > 1 ? text.celebrationNames.join(' · ') : ''
  const longest = Math.max(text.firstName.length, text.secondName.length, 4)
  const nameSize = Math.max(theme.nameSize.min, Math.min(theme.nameSize.max, theme.nameSize.scale / longest))
  const row = (top: number, style: React.CSSProperties, content: string) => el('div', { style: {
    position: 'absolute', top, left, width,
    display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
    ...style,
  } }, content)
  const name = (value: string, { top, height }: { top: number; height: number }) => row(top, {
    height, fontFamily: theme.nameFont ? 'Card Names' : 'Invitation Serif',
    fontSize: nameSize, lineHeight: 1, color: main,
  }, value)

  return el('div', { style: {
    display: 'flex', width: '1200px', height: '630px', position: 'relative',
    backgroundColor: theme.backdrop, fontFamily: 'Invitation Serif',
  } },
    theme.panel
      ? el('img', { src: background, width: theme.panel.width, height: 630, style: { position: 'absolute', top: 0, left: theme.panel.left, objectFit: 'cover' } })
      : el('img', { src: background, width: 1200, height: 630, style: { position: 'absolute', top: 0, left: 0 } }),
    theme.panel ? el('div', { style: { position: 'absolute', top: 0, left: theme.panel.left, width: 2, height: 630, backgroundColor: accent, opacity: 0.55 } }) : null,
    row(theme.kicker.top, {
      fontSize: theme.kicker.size, letterSpacing: `${theme.kicker.spacing}px`, color: accent,
    }, 'WE ARE GETTING MARRIED'),
    name(text.firstName, theme.first),
    row(theme.joiner.top, {
      height: theme.joiner.height, fontSize: theme.joiner.size, fontStyle: 'italic', fontWeight: 300, color: accent,
    }, '&'),
    name(text.secondName, theme.second),
    text.weddingDate ? row(theme.date.top, {
      fontFamily: 'Preview Date', fontSize: theme.date.size, letterSpacing: '3px', color: main,
    }, text.weddingDate) : null,
    celebrationText ? row(theme.celebrations.top, {
      fontSize: celebrationText.length > 60 ? theme.celebrations.small : theme.celebrations.size,
      lineHeight: 1.15, color: main,
    }, celebrationText) : null,
    text.companyName ? row(celebrationText ? theme.company.top : theme.company.alone, {
      fontSize: text.companyName.length > 35 ? theme.company.size - 4 : theme.company.size,
      fontStyle: 'italic', fontWeight: 300, letterSpacing: '1px', color: accent,
    }, `Invitation by ${text.companyName}`) : null,
  )
}

/** Sample cards for public demo routes. They are not stored invitations, so no Supabase lookup runs. */
type DemoCard = {
  template: number
  groom: string
  bride: string
  brideFirst: boolean
  date: string
  companyName: string
  celebrations: string[]
}

const DEMO_CARDS = new Map<string, DemoCard>([
  ['kerala-dawn', {
    template: 20,
    groom: 'Arjun',
    bride: 'Meera',
    brideFirst: false,
    date: '2027-02-15',
    companyName: 'Shaadi Invites',
    celebrations: ['Nischayam', 'Mylanchi & Haldi', 'Vivaham (Muhurtham)', 'Sadhya'],
  }],
])

/** `15 • 02 • 2027`, the card's date line. */
function cardDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC',
  }).format(date).replace(/\//g, ' • ')
}

/** Company landing card: use the storefront banner alone, without overlaid branding or copy. */
async function renderStoreCard(slug: string, origin: string, supabaseUrl: string, supabaseKey: string) {
  let banner = ''

  try {
    const customCard = await readFile(join(process.cwd(), `public/og-${slug}.jpg`))
    banner = `data:image/jpeg;base64,${customCard.toString('base64')}`
  } catch {
    // Most stores use their regular landing banner below.
  }

  if (!banner) try {
    const r = await fetch(`${supabaseUrl}/rest/v1/rpc/get_store_landing`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: supabaseKey, Authorization: `Bearer ${supabaseKey}` },
      body: JSON.stringify({ p_slug: slug }),
    })
    if (r.ok) {
      const company = (await r.json())?.company ?? {}
      const base = typeof company.branding_base_url === 'string' ? company.branding_base_url.replace(/\/$/, '') : ''
      // Mirror companyAssetURL: repository-backed stores use /landing/{slug}.png;
      // remotely branded stores only use a banner when hero_image_path opts in.
      const bannerUrl = base && !company.hero_image_path
        ? null
        : new URL(`${base}/landing/${encodeURIComponent(slug)}.png`, origin)
      if (bannerUrl) {
        const response = await fetch(bannerUrl, { signal: AbortSignal.timeout(3000) })
        if (response.ok) {
          const image = await sharp(Buffer.from(await response.arrayBuffer()))
            .resize(1200, 630, { fit: 'cover', position: 'attention' })
            .jpeg({ quality: 88, mozjpeg: true })
            .toBuffer()
          banner = `data:image/jpeg;base64,${image.toString('base64')}`
        }
      }
    }
  } catch {
    // Keep the neutral fallback if store artwork is temporarily unavailable.
  }

  const el = React.createElement
  const card = el('div', { style: {
    display: 'flex', width: '1200px', height: '630px',
    backgroundColor: '#f5efe5', overflow: 'hidden',
  } },
    banner ? el('img', {
      src: banner, width: 1200, height: 630,
      style: { objectFit: 'cover' },
    }) : el('div', { style: { display: 'flex', width: 1200, height: 630, backgroundColor: '#f5efe5' } }),
  )

  return new ImageResponse(card, {
    width: 1200,
    height: 630,
    headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600' },
  })
}

async function renderPreview(req: Request) {
  const { searchParams } = new URL(req.url)
  const slug = searchParams.get('slug') ?? ''
  const demo = DEMO_CARDS.get(searchParams.get('demo') ?? '')
  const supabaseUrl = process.env.VITE_SUPABASE_URL ?? ''
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY ?? ''

  const storeSlug = searchParams.get('store') ?? ''
  if (storeSlug && /^[a-z0-9][a-z0-9-]{0,79}$/.test(storeSlug) && supabaseUrl && supabaseKey) {
    return renderStoreCard(storeSlug, new URL(req.url).origin, supabaseUrl, supabaseKey)
  }

  let groom = 'Groom'
  let bride = 'Bride'
  let brideFirst = false
  let template = 0
  let companyName = ''
  let weddingDate = ''
  let celebrationNames: string[] = []

  if (demo) {
    groom = demo.groom
    bride = demo.bride
    brideFirst = demo.brideFirst
    template = demo.template
    companyName = demo.companyName
    celebrationNames = demo.celebrations
    weddingDate = cardDate(demo.date)
  } else if (slug && supabaseUrl && supabaseKey) {
    try {
      const rpc = slug.startsWith('test-invite/') ? 'get_test_published_invitation' : 'get_published_invitation'
      const r = await fetch(`${supabaseUrl}/rest/v1/rpc/${rpc}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({ p_path: slug }),
      })
      if (r.ok) {
        const d = await r.json()
        const det = d?.details ?? {}
        if (typeof det.groom === 'string' && det.groom.trim()) groom = det.groom.trim()
        if (typeof det.bride === 'string' && det.bride.trim()) bride = det.bride.trim()
        brideFirst = det.brideFirst === true
        template = Number(det.template) || 0
        companyName = typeof det.companyName === 'string' ? det.companyName.trim() : ''
        const celebrationEvents = Array.isArray(det.events)
          ? det.events.filter((event: { title?: unknown }) => typeof event?.title === 'string' && event.title.trim())
          : []
        celebrationEvents.sort((a: { title?: string; date?: string; time?: string }, b: { title?: string; date?: string; time?: string }) => {
          const dateOrder = (a.date || '9999-12-31').localeCompare(b.date || '9999-12-31')
          const timeOrder = (a.time || '23:59').localeCompare(b.time || '23:59')
          return dateOrder || timeOrder || (a.title || '').localeCompare(b.title || '', 'en', { sensitivity: 'base' })
        })
        celebrationNames = celebrationEvents.map((event: { title: string }) => event.title.trim())
        if (typeof det.date === 'string' && det.date) weddingDate = cardDate(det.date)
      }
    } catch {
      // Keep a usable card if invitation data is temporarily unavailable.
    }
  }

  const assets = await previewAssets()
  const firstName = brideFirst ? bride : groom
  const secondName = brideFirst ? groom : bride
  const headers = { 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=3600' }
  const baseFonts = [
    { name: 'Invitation Serif', data: assets.regular, weight: 400 as const, style: 'normal' as const },
    { name: 'Invitation Serif', data: assets.italic, weight: 300 as const, style: 'italic' as const },
    { name: 'Preview Date', data: assets.dateFont, weight: 400 as const, style: 'normal' as const },
  ]

  const origin = new URL(req.url).origin
  const handmade = CARD_THEMES[template]
  let theme = handmade ?? panelTheme(template)
  let themed = theme ? await themeAssets(theme, origin) : null
  if (!themed && handmade) {
    // Artwork missing from the deployment: fall back to the template's opening still.
    theme = panelTheme(template)
    themed = theme ? await themeAssets(theme, origin) : null
  }
  if (theme && themed) {
    return new ImageResponse(
      themedCard(theme, { firstName, secondName, weddingDate, celebrationNames, companyName }, themed.background),
      {
        width: 1200,
        height: 630,
        fonts: themed.nameFont
          ? [...baseFonts, { name: 'Card Names', data: themed.nameFont, weight: 400 as const, style: 'normal' as const }]
          : baseFonts,
        headers,
      },
    )
  }
  const celebrationText = celebrationNames.join(' · ')
  // Both names shrink together when needed to fit the left panel.
  const nameSize = Math.max(28, Math.min(124, 1150 / Math.max(firstName.length, secondName.length)))
  const nameStyle: React.CSSProperties = {
    display: 'flex', justifyContent: 'center', width: '100%',
    fontSize: nameSize, fontWeight: 400, lineHeight: 1.05,
    textAlign: 'center', wordBreak: 'break-word',
  }

  // Keep rendering in this entry file so Vercel need not resolve an emitted
  // sibling TSX module. createElement keeps the endpoint a plain .ts function.
  const el = React.createElement
  const card = el('div', { style: {
    display: 'flex', width: '1200px', height: '630px', position: 'relative',
    backgroundColor: '#063b39', color: '#fff3df', fontFamily: 'Invitation Serif',
  } },
    el('img', { src: assets.background, width: 1200, height: 630, style: {
      position: 'absolute', top: 0, left: 0, objectFit: 'cover',
    } }),
    el('div', { style: {
      position: 'absolute', top: 38, left: 60, width: 780, height: 126,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    } }, el('span', { style: nameStyle }, firstName)),
    el('div', { style: {
      position: 'absolute', top: 158, left: 60, width: 780, height: 58,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 60, fontStyle: 'italic', fontWeight: 300,
    } }, 'weds'),
    el('div', { style: {
      position: 'absolute', top: 215, left: 60, width: 780, height: 126,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    } }, el('span', { style: nameStyle }, secondName)),
    weddingDate ? el('div', { style: {
      position: 'absolute', top: 362, left: 60, width: 780,
      display: 'flex', justifyContent: 'center', fontFamily: 'Preview Date',
      fontSize: 46, fontWeight: 400, letterSpacing: '2px',
    } }, weddingDate) : null,
    celebrationText ? el('div', { style: {
      position: 'absolute', top: 408, left: 60, width: 780, height: 130,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', fontSize: celebrationText.length > 110 ? 27 : celebrationText.length > 65 ? 34 : 42,
      lineHeight: 1.2, wordBreak: 'break-word', letterSpacing: '.3px',
    } }, celebrationText) : null,
    companyName ? el('div', { style: {
      position: 'absolute', top: celebrationText ? 530 : 500, left: 74, width: 752,
      display: 'flex', justifyContent: 'center', textAlign: 'center',
      fontSize: companyName.length > 35 ? 26 : 34,
      fontStyle: 'italic', fontWeight: 300, lineHeight: 1.15, letterSpacing: '1px', wordBreak: 'break-word',
    } }, `Invitation by ${companyName}`) : null,
  )

  return new ImageResponse(
    card,
    {
      width: 1200,
      height: 630,
      fonts: baseFonts,
      headers,
    },
  )
}

export default async function og(request: IncomingMessage, response: ServerResponse) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.statusCode = 405
    response.setHeader('Allow', 'GET, HEAD')
    response.end()
    return
  }
  const url = new URL(request.url || '/api/og', `https://${request.headers.host || 'www.shaadiinvites.in'}`)
  let image: Response
  try {
    image = await renderPreview(new Request(url))
  } catch (error) {
    // Never return an error to a link crawler: send the bundled artwork and log the cause.
    console.error('og render failed', error)
    const fallback = await readFile(join(process.cwd(), 'public/og-background-optimized.jpg'))
    image = new Response(new Uint8Array(fallback), { status: 200, headers: { 'Cache-Control': 'public, max-age=300' } })
  }
  const bytes = await sharp(Buffer.from(await image.arrayBuffer()))
    .jpeg({ quality: 85, mozjpeg: true, chromaSubsampling: '4:4:4' })
    .toBuffer()
  response.statusCode = image.status
  image.headers.forEach((value, name) => response.setHeader(name, value))
  response.setHeader('Content-Type', 'image/jpeg')
  response.setHeader('Content-Length', bytes.byteLength)
  response.end(request.method === 'HEAD' ? undefined : bytes)
}

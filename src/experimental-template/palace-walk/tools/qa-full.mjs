// Palace Walk — functional QA: room jumps, RSVP, calendar download, event counts, desktop, reduced motion.
// Usage (repo root, dev server running, unsandboxed shell):
//   node src/experimental-template/palace-walk/tools/qa-full.mjs --out /tmp/pw-qa
import { chromium } from 'playwright'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const args = process.argv.slice(2)
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d }
const out = flag('--out', '/tmp/pw-qa')
const port = flag('--port', '5199')
fs.mkdirSync(out, { recursive: true })

const cache = path.join(os.homedir(), 'Library/Caches/ms-playwright')
let executablePath
if (fs.existsSync(cache)) {
  const dir = fs.readdirSync(cache).find((d) => d.startsWith('chromium_headless_shell'))
  if (dir) {
    const subs = fs.readdirSync(path.join(cache, dir)).filter((d) => d.startsWith('chrome-headless-shell'))
    const sub = subs.find((d) => d.includes(process.arch === 'arm64' ? 'arm64' : 'x64')) ?? subs[0]
    const exe = sub && path.join(cache, dir, sub, 'chrome-headless-shell')
    if (exe && fs.existsSync(exe)) executablePath = exe
  }
}
const browser = await chromium.launch(executablePath ? { executablePath } : {})
const report = {}

async function open({ query = '', viewport = { width: 390, height: 844 }, reduced = false } = {}) {
  const ctx = await browser.newContext({ viewport, reducedMotion: reduced ? 'reduce' : 'no-preference', acceptDownloads: true })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto(`http://localhost:${port}/experimental/palace-walk${query}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2000)
  const frame = page.frames()[1] ?? page.mainFrame()
  const iframe = await page.$('iframe')
  const shot = (name) => (iframe ? iframe.screenshot({ path: `${out}/${name}.png` }) : page.screenshot({ path: `${out}/${name}.png` }))
  await frame.click('.pw-seal')
  await page.waitForTimeout(reduced ? 300 : 2600)
  return { ctx, page, frame, shot, errors }
}

async function jump(frame, page, label, wait = 3200) {
  // the pill only exists past the gate; nudge into the hall first
  if (!(await frame.$('.pw-rooms__pill'))) {
    await frame.evaluate(() => document.querySelector('#pw-room-hall')?.scrollIntoView())
    await page.waitForTimeout(1200)
  }
  await frame.click('.pw-rooms__pill')
  await frame.click(`.pw-rooms__list button:has-text("${label}")`)
  await page.waitForTimeout(wait)
}

// 1. Phone, default data: jump to each room, RSVP, calendar
{
  const { ctx, page, frame, shot, errors } = await open()
  for (const label of ['Entrance Hall', 'The Courtyard', 'The Gallery', 'Durbar Hall', 'The Balcony']) {
    await jump(frame, page, label)
    await shot(`jump-${label.replace(/\W+/g, '-').toLowerCase()}`)
  }
  await jump(frame, page, 'The Gallery')
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 8000 }).catch(() => null),
    frame.click('.pw-panel--event .pw-btn--quiet'),
  ])
  report.ics = download ? download.suggestedFilename() : 'NO DOWNLOAD'
  report.galleryLinks = await frame.$$eval('.pw-panel--event a', (as) => as.slice(0, 2).map((a) => a.href.slice(0, 60)))

  await jump(frame, page, 'Durbar Hall')
  await frame.evaluate(() => document.querySelector('.pw-panel--rsvp')?.scrollIntoView({ block: 'center' }))
  await page.waitForTimeout(1500)
  await frame.fill('.pw-rsvp input[type=text]', 'Ayesha Rahman')
  await frame.click('.pw-choice label:first-of-type')
  await frame.selectOption('.pw-rsvp select', '3')
  await page.waitForTimeout(300)
  await shot('rsvp-filled')
  await frame.click('.pw-rsvp button[type=submit]')
  await page.waitForTimeout(800)
  report.rsvpThanks = await frame.$eval('.pw-rsvp__thanks', (el) => el.textContent?.trim()).catch(() => 'MISSING')
  await shot('rsvp-sent')
  report.phoneErrors = errors.slice(0, 6)
  report.overflow = await frame.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
  await ctx.close()
}

// 2. Event counts
for (const n of [1, 6]) {
  const { ctx, page, frame, shot, errors } = await open({ query: `?events=${n}` })
  await jump(frame, page, 'The Gallery')
  report[`events${n}`] = { panels: await frame.$$eval('.pw-panel--event', (e) => e.length), title: await frame.$eval('.pw-gallery h2', (h) => h.textContent), errors: errors.slice(0, 4) }
  await shot(`events-${n}`)
  await ctx.close()
}

// 3. Desktop
{
  const { ctx, page, frame, errors } = await open({ viewport: { width: 1440, height: 900 } })
  await page.screenshot({ path: `${out}/desktop-gate.png` })
  await jump(frame, page, 'The Courtyard')
  await page.screenshot({ path: `${out}/desktop-court.png` })
  report.desktopErrors = errors.slice(0, 4)
  await ctx.close()
}

// 4. Reduced motion: every room
{
  const { ctx, page, frame, shot, errors } = await open({ reduced: true })
  for (const label of ['The Courtyard', 'The Gallery', 'Durbar Hall', 'The Balcony']) {
    await jump(frame, page, label, 1500)
    await shot(`reduced-${label.replace(/\W+/g, '-').toLowerCase()}`)
  }
  report.reducedErrors = errors.slice(0, 4)
  await ctx.close()
}

console.log(JSON.stringify(report, null, 1))
await browser.close()

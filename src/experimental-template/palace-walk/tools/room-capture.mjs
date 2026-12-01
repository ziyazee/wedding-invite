// Palace Walk — record one room standing still (e.g. to check living water).
// Usage (repo root, dev server running, unsandboxed shell):
//   node src/experimental-template/palace-walk/tools/room-capture.mjs --room "The Courtyard" --out /tmp/pw-room [--frames 48] [--every 80]
import { chromium } from 'playwright'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const args = process.argv.slice(2)
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d }
const out = flag('--out', '/tmp/pw-room')
const room = flag('--room', 'The Courtyard')
const frames = Number(flag('--frames', '48'))
const every = Number(flag('--every', '80'))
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
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage()
const errors = []
page.on('pageerror', (e) => errors.push(String(e)))
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
await page.goto(`http://localhost:${port}/experimental/palace-walk`, { waitUntil: 'networkidle' })
await page.waitForTimeout(2000)
const frame = page.frames()[1] ?? page.mainFrame()
const iframe = await page.$('iframe')
await frame.click('.pw-seal')
await page.waitForTimeout(2500)
await frame.evaluate(() => document.querySelector('#pw-room-hall')?.scrollIntoView())
await page.waitForTimeout(1200)
await frame.click('.pw-rooms__pill')
await frame.click(`.pw-rooms__list button:has-text("${room}")`)
await page.waitForTimeout(3500)
for (let k = 0; k < frames; k++) {
  await iframe.screenshot({ path: `${out}/r${String(k).padStart(3, '0')}.png` })
  await page.waitForTimeout(every)
}
console.log(JSON.stringify({ frames, errors: errors.slice(0, 5), out }))
await browser.close()

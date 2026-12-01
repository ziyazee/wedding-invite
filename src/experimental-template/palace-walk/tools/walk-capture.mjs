// Palace Walk — capture the walk as frames (390px phone, through the 9:16 iframe frame).
// Usage (repo root, dev server running, unsandboxed shell):
//   node src/experimental-template/palace-walk/tools/walk-capture.mjs --out /tmp/pw-walk [--steps 160] [--wheel 70] [--reduced]
// Then: ffmpeg -framerate 24 -i /tmp/pw-walk/f%04d.png -pix_fmt yuv420p walk.mp4
import { chromium } from 'playwright'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const args = process.argv.slice(2)
const flag = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d }
const out = flag('--out', '/tmp/pw-walk')
const steps = Number(flag('--steps', '160'))
const wheel = Number(flag('--wheel', '70'))
const port = flag('--port', '5199')
const reduced = args.includes('--reduced')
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
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: reduced ? 'reduce' : 'no-preference' })
const page = await ctx.newPage()
const errors = []
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
page.on('pageerror', (e) => errors.push(String(e)))

await page.goto(`http://localhost:${port}/experimental/palace-walk`, { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
const frame = page.frames()[1] ?? page.mainFrame()
const iframe = await page.$('iframe')
const shoot = async (file) => (iframe ? iframe.screenshot({ path: file }) : page.screenshot({ path: file }))

let n = 0
const frameShot = () => shoot(`${out}/f${String(n++).padStart(4, '0')}.png`)

for (let k = 0; k < 12; k++) await frameShot()
await shoot(`${out}/still-gate-closed.png`)
await frame.click('.pw-seal')
for (let k = 0; k < 36; k++) { await page.waitForTimeout(70); await frameShot() }
await shoot(`${out}/still-gate-open.png`)

const box = await (iframe ?? (await page.$('body'))).boundingBox()
await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
for (let k = 0; k < steps; k++) {
  await page.mouse.wheel(0, wheel)
  await page.waitForTimeout(40)
  await frameShot()
}
for (let k = 0; k < 20; k++) { await page.waitForTimeout(60); await frameShot() }

const info = await frame.evaluate(() => ({ y: window.scrollY, h: document.documentElement.scrollHeight, overflow: document.documentElement.scrollWidth > window.innerWidth }))
console.log(JSON.stringify({ frames: n, ...info, errors: errors.slice(0, 8), out }))
await browser.close()

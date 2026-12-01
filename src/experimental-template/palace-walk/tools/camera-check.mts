// Palace Walk — continuity check for the camera. Walks g from the gate to the last room in tiny steps,
// placing rooms exactly as core/Walk.tsx does, and reports the biggest single-step change in any
// visible plate's scale, offset or opacity. A snap shows up as a step far larger than its neighbours.
// Usage: node src/experimental-template/palace-walk/tools/camera-check.mts
import { afar, compose, geo, IDENTITY, smoothstep, travel } from '../core/camera.ts'
import type { Door, Placement } from '../core/camera.ts'

const boxes = [
  { x0: 0.2681, y0: 0.2656, x1: 0.7306, y1: 0.8336 },
  { x0: 0.3417, y0: 0.2305, x1: 0.6556, y1: 0.807 },
  { x0: 0.4083, y0: 0.318, x1: 0.5903, y1: 0.5977 },
  { x0: 0.4278, y0: 0.3453, x1: 0.5667, y1: 0.6273 },
  { x0: 0.3611, y0: 0.2758, x1: 0.6347, y1: 0.7531 },
]
const doors: (Door | undefined)[] = [...boxes.map((b) => ({ cy: (b.y0 + b.y1) / 2, w: b.x1 - b.x0, h: b.y1 - b.y0 })), undefined]
const last = doors.length - 1

for (const [W, H] of [[390, 693], [390, 844], [430, 932]]) {
  const g0 = geo(W, H)
  const empty = new Set<string>()
  const state = (g: number) => {
    const i = Math.min(Math.floor(g), last)
    const p = i === last ? 0 : g - i
    const e = smoothstep(0, 1, p)
    const pl: (Placement | null)[] = doors.map(() => null)
    const d = doors[i]
    if (d) {
      const { here, next } = travel(g0, d, e)
      pl[i] = here
      pl[i + 1] = next
    } else pl[i] = IDENTITY
    for (let j = i + 2; j <= last; j++) {
      const prev = pl[j - 1]
      const prevDoor = doors[j - 1]
      if (!prev || !prevDoor) break
      pl[j] = compose(prev, afar(g0, prevDoor))
    }
    // every visible doorway must have a room behind it
    pl.forEach((x, j) => {
      if (x && doors[j] && j < last && !pl[j + 1]) empty.add(`room ${j} at g=${g.toFixed(2)}`)
    })
    return pl.map((x, j) => (x ? { ...x, o: j === i ? 1 - smoothstep(0.8, 1, p) : 1 } : null))
  }
  const step = 0.0005
  let worst = { ds: 0, dt: 0, do: 0, at: 0 }
  let prev = state(0)
  for (let g = step; g <= last + 1e-9; g += step) {
    const cur = state(g)
    cur.forEach((c, j) => {
      const q = prev[j]
      if (!c || !q || c.o < 0.02) return
      const ds = Math.abs(Math.log(c.s / q.s))
      const dt = Math.abs(c.t - q.t) / H
      const dop = Math.abs(c.o - q.o)
      if (ds > worst.ds) worst = { ...worst, ds, at: g }
      if (dt > worst.dt) worst.dt = dt
      if (dop > worst.do) worst.do = dop
    })
    prev = cur
  }
  const ok = worst.ds < 0.01 && worst.dt < 0.01 && worst.do < 0.01 && empty.size === 0
  if (empty.size) console.log(`  empty doorways: ${[...empty].slice(0, 4).join(', ')}`)
  console.log(
    `${W}x${H}: biggest step per 1/2000 room — scale ${(worst.ds * 100).toFixed(3)}% (at g=${worst.at.toFixed(3)}), offset ${(worst.dt * 100).toFixed(3)}% of height, opacity ${worst.do.toFixed(4)}  ${ok ? 'smooth' : 'SNAP'}`,
  )
}

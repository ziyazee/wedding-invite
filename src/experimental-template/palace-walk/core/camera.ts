/* Palace Walk — camera maths. Pure functions, no DOM.

   Every room plate is a 9:16 box centred on the stage and scaled to cover it. A room's place on screen
   is a Placement { s, t }: scale about the stage centre, then a vertical offset t (px). Doorways are
   centred horizontally, so x never moves.

   Walking from room i to room i+1 (eased progress e in 0..1):
   - room i zooms about its doorway centre (geometric 1 → S) while the doorway centre glides to the
     stage centre; S is the scale at which the opening exactly fills the stage;
   - room i+1 sits centred in the doorway, growing from its "seen from afar" scale to 1, and never
     smaller than the opening (so its edges are never visible through it);
   - room i+2 rides inside room i+1's doorway at its own afar scale. */

export interface Door {
  /** doorway centre, fraction of plate height */
  cy: number
  /** doorway opening width / height, fractions of plate width / height */
  w: number
  h: number
}

export interface Placement {
  s: number
  t: number
}

export interface Geo {
  W: number
  H: number
  /** covering plate size */
  pw: number
  ph: number
}

const AFAR_MARGIN = 1.25
const COVER_MARGIN = 0.06

export const IDENTITY: Placement = { s: 1, t: 0 }

export function geo(W: number, H: number): Geo {
  return { W, H, pw: Math.max(W, (H * 9) / 16), ph: Math.max(H, (W * 16) / 9) }
}

export function compose(outer: Placement, inner: Placement): Placement {
  return { s: outer.s * inner.s, t: outer.s * inner.t + outer.t }
}

export const smoothstep = (a: number, b: number, x: number) => {
  const k = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return k * k * (3 - 2 * k)
}

const doorY = (g: Geo, d: Door) => (g.H - g.ph) / 2 + d.cy * g.ph

/** Where the next room sits, relative to a room at rest, when seen through its doorway. */
export function afar(g: Geo, d: Door): Placement {
  return { s: Math.max(d.w, d.h) * AFAR_MARGIN, t: doorY(g, d) - g.H / 2 }
}

/** The scale at which a doorway's opening exactly covers the stage. */
export function fillScale(g: Geo, d: Door): number {
  return Math.max(g.W / (d.w * g.pw), g.H / (d.h * g.ph))
}

/** Placements of the current room and the one through its doorway, at eased progress e. */
export function travel(g: Geo, d: Door, e: number): { here: Placement; next: Placement } {
  const yc = doorY(g, d)
  const S = fillScale(g, d)
  const s = Math.pow(S, e)
  const doorScreenY = yc + (g.H / 2 - yc) * e
  const here = { s, t: doorScreenY - g.H / 2 - s * (yc - g.H / 2) }

  // the next room must cover only the part of the opening that is on screen; covering the whole
  // opening (taller than the stage near the end) would leave it oversized and snap on arrival
  const halfW = Math.min(d.w * g.pw * s, g.W) / 2
  const halfH = (d.h * g.ph * s) / 2
  const top = Math.max(doorScreenY - halfH, 0)
  const bottom = Math.min(doorScreenY + halfH, g.H)
  const reachY = Math.max(doorScreenY - top, bottom - doorScreenY)
  const cover = Math.max((2 * halfW) / g.pw, (2 * reachY) / g.ph) * (1 + COVER_MARGIN * (1 - e))

  const s0 = afar(g, d).s
  const grown = Math.pow(s0, 1 - e)
  const next = { s: Math.max(grown, cover), t: doorScreenY - g.H / 2 }
  return { here, next }
}

export const toTransform = (p: Placement) => `translate3d(0, ${p.t.toFixed(2)}px, 0) scale(${p.s.toFixed(5)})`

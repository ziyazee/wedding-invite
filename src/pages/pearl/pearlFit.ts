import { useEffect, useLayoutEffect, useState } from 'react'
import type { RefObject } from 'react'
import { txt } from './pearlFields'

/** Pearl places text on a fixed 1080-unit canvas. `unit` converts a design
 * coordinate into the scaled CSS length used throughout the template.
 * `--fit` is `100cqw / 24`, so 1080 design units span the container exactly. */
const DESIGN_UNIT = 1080 / 24
export const unit = (value: number) => `calc(${+(value / DESIGN_UNIT).toFixed(4)} * var(--fit))`

/** Shrink a size so `text` is unlikely to exceed `max` design units, using a
 * per-character width factor. A cheap pre-font-load estimate. */
export const shrinkToFit = (text: unknown, size: number, max: number, factor: number) =>
  size * Math.min(1, max / (Math.max(1, String(text ?? '').length) * factor * size))

/** Square-root falloff used by the guest-information cards. */
export const sampleFit = (text: unknown, size: number, sample: number) =>
  size * Math.min(1, Math.sqrt(sample / Math.max(1, String(text).length)))

/** Leading compensation: shifts a block up by half the extra line height so a
 * `lh` value lands on the artwork baseline authored at 1.15. */
export const lead = (size: number, lineHeight: number) => (lineHeight - 1.15) * size / 2

export type InkAnchor = { x: number; top: number; size: number; ink: { h: number; cx: number; cy: number } }
export type MonogramVariant = 'cover' | 'closing'

/** Per-row [y, left, right] bounds of the artwork's clear area. The monogram
 * must sit inside these to avoid colliding with the painted frame. */
export const INK_BOUNDS: Record<MonogramVariant, number[][]> = {
  cover: [
    [430, 474, 607], [440, 471, 610], [450, 455, 625], [460, 451, 629], [470, 441, 639],
    [480, 425, 654], [490, 419, 662], [500, 417, 663], [650, 418, 662], [660, 423, 657],
    [670, 436, 643], [680, 451, 629], [690, 453, 627], [700, 466, 614],
  ],
  closing: [
    [370, 467, 610], [380, 462, 617], [390, 461, 619], [400, 439, 636], [410, 438, 641],
    [420, 426, 653], [430, 415, 661], [440, 401, 675], [450, 397, 680], [640, 401, 677],
    [650, 411, 666], [660, 426, 655], [670, 437, 642], [680, 440, 639], [690, 451, 625],
  ],
}

/** Fallback placement plus the ink region each initial should fill. */
export const INK_ANCHORS: Record<MonogramVariant, InkAnchor[]> = {
  cover: [
    { x: 499.25, top: 438.4, size: 125.935, ink: { h: 111, cx: 516.3, cy: 499.5 } },
    { x: 562.55, top: 554.7, size: 139.587, ink: { h: 120.5, cx: 585.8, cy: 635.3 } },
  ],
  closing: [
    { x: 495.65, top: 395.5, size: 150.71, ink: { h: 125, cx: 515, cy: 472 } },
    { x: 565.6, top: 532.8, size: 151.01, ink: { h: 117, cx: 588.3, cy: 613.5 } },
  ],
}

export type MonogramFit = { x: number; top: number; size: number }

/** Merge a measured fit over the authored fallback. */
export const anchorStyle = (anchor: InkAnchor, fit: MonogramFit | null) => ({
  ...(fit ?? { x: anchor.x, top: anchor.top, size: anchor.size }),
  lh: 1.4,
})

type GlyphBox = { l: number; r: number; t: number; b: number }

/** Alpha-scan one glyph to find its true ink box, relative to the draw origin. */
function glyphBox(ctx: CanvasRenderingContext2D, text: string, size: number, font: string): GlyphBox | null {
  const side = Math.ceil(size * 4)
  const canvas = ctx.canvas
  canvas.width = side
  canvas.height = side
  ctx.font = `${size}px ${font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(text, side / 2, side * 0.6)
  const pixels = ctx.getImageData(0, 0, side, side).data
  let box = [Infinity, Infinity, -1, -1]
  for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {
      if (pixels[(y * side + x) * 4 + 3] >= 96) {
        box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]
      }
    }
  }
  if (box[2] < 0) return null
  return { l: box[0] - side / 2, r: box[2] + 1 - side / 2, t: box[1] - side * 0.6, b: box[3] + 1 - side * 0.6 }
}

/** Interpolate the clear-area bounds at row `y`; null outside the table. */
function boundsAt(table: number[][], y: number): [number, number] | null {
  if (y < table[0][0] || y > table.at(-1)![0]) return null
  const index = table.findIndex(([row]) => row >= y)
  const [row, left, right] = table[index]
  const [prevRow, prevLeft, prevRight] = table[Math.max(0, index - 1)]
  const ratio = row === prevRow ? 0 : (y - prevRow) / (row - prevRow)
  return [prevLeft + (left - prevLeft) * ratio, prevRight + (right - prevRight) * ratio]
}

/** True when every opaque pixel of the glyph sits inside the clear area. */
function glyphFits(
  ctx: CanvasRenderingContext2D, text: string, size: number, font: string,
  box: GlyphBox & { h: number }, cx: number, cy: number, table: number[][], pad: number,
) {
  const originX = cx - (box.l + box.r) / 2
  const originY = cy - (box.t + box.b) / 2
  const left = Math.floor(originX + box.l - 3)
  const top = Math.floor(originY + box.t - 3)
  const width = Math.ceil(box.r - box.l + 6)
  const height = Math.ceil(box.h + 6)
  const canvas = ctx.canvas
  canvas.width = width
  canvas.height = height
  ctx.font = `${size}px ${font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(text, originX - left, originY - top)
  const pixels = ctx.getImageData(0, 0, width, height).data
  for (let y = 0; y < height; y++) {
    const row = boundsAt(table, y + top)
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] < 96) continue
      if (!row || x + left < row[0] + pad || x + left > row[1] - pad) return false
    }
  }
  return true
}

/** Largest size (and nudged position) at which `text` clears the artwork.
 * Scales down from the ink height, trying small horizontal offsets at each step. */
export function fitInitial(text: string, anchor: InkAnchor, table: number[][], font: string, pad = 4): MonogramFit | null {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!ctx) return null
  const base = glyphBox(ctx, text, anchor.size, font)
  if (!base || base.b - base.t < 4) return null
  for (let scale = Math.min(1.6, anchor.ink.h / (base.b - base.t)); scale >= 0.5; scale *= 0.98) {
    const size = anchor.size * scale
    const box = { l: base.l * scale, r: base.r * scale, t: base.t * scale, b: base.b * scale, h: (base.b - base.t) * scale }
    const nudge = [0, -4, 4, -8, 8, -12, 12, -16, 16, -20, 20]
      .find(offset => glyphFits(ctx, text, size, font, box, anchor.ink.cx + offset, anchor.ink.cy, table, pad))
    if (nudge === undefined) continue
    ctx.font = `${size}px ${font}`
    const metrics = ctx.measureText(text)
    const ascent = metrics.fontBoundingBoxAscent
    const descent = metrics.fontBoundingBoxDescent
    if (!Number.isFinite(ascent) || !Number.isFinite(descent) || ascent + descent <= 0) return null
    const centre = anchor.ink.cy - (box.t + box.b) / 2
    return {
      x: anchor.ink.cx + nudge - (box.l + box.r) / 2,
      top: centre - ascent - (1.4 * size - (ascent + descent)) / 2,
      size,
    }
  }
  return null
}

/** Fit both initials once their script font has actually loaded. Before that
 * the authored fallback placement is used, so nothing jumps on a cold load. */
export function useMonogramFit(
  ref: RefObject<HTMLElement | null>, variant: MonogramVariant, chars: [string, string],
): [MonogramFit | null, MonogramFit | null] {
  const [fits, setFits] = useState<[MonogramFit | null, MonogramFit | null]>([null, null])
  const key = chars.join('')
  useEffect(() => {
    const probe = ref.current?.querySelector('.pl-mono')
    if (!probe || typeof document === 'undefined' || !document.fonts) return
    let alive = true
    const font = getComputedStyle(probe).fontFamily
    Promise.all([document.fonts.load(`100px ${font}`, key), document.fonts.ready]).then(() => {
      if (!alive || !document.fonts.check(`100px ${font}`, key)) return
      const next = chars.map((char, index) =>
        char ? fitInitial(char, INK_ANCHORS[variant][index], INK_BOUNDS[variant], font) : null)
      setFits([next[0] ?? null, next[1] ?? null])
    }).catch(() => {})
    return () => { alive = false }
    // `key` stands in for `chars`; the ref identity is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, variant, key])
  return fits
}

/** Scale factor that keeps a block within `budget` design units of height.
 *
 * The invitation wording sits inside an oval frame, and its length varies with
 * the order (a long welcome message adds several lines). Capping the width only
 * trades horizontal overflow for vertical, so the whole block is scaled down
 * instead once it outgrows the oval. Returns 1 while it still fits.
 *
 * `transform` is used by the caller rather than `translate`, leaving `translate`
 * to Tailwind's centring utilities and to EditableText's saved offsets. */
export function useFitHeight(ref: RefObject<HTMLElement | null>, budget: number, signature: string) {
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => {
      const section = element.closest('[data-invite-section]') as HTMLElement | null
      if (!section) return
      // The section spans 1920 design units, so the budget converts by ratio.
      const allowed = section.clientHeight * (budget / 1920)
      // scrollHeight is a layout value, so it stays the unscaled height even
      // while a transform is applied — no feedback loop.
      const natural = element.scrollHeight
      const next = allowed > 0 && natural > allowed ? allowed / natural : 1
      setScale(previous => (Math.abs(previous - next) < 0.005 ? previous : next))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, budget, signature])
  return scale
}

/** Measure the widest of `values` with real font metrics and return the size
 * that keeps it within `maxWidth` design units. Falls back to the character
 * estimate until the font is ready. */
export function useFitSize(
  ref: RefObject<HTMLElement | null>, selector: string, values: (string | undefined)[],
  size: number, maxWidth: number,
  { upper = false, track = 0, word = 0, factor }:
    { upper?: boolean; track?: number; word?: number; factor?: number } = {},
) {
  const lines = values.map(txt).filter(Boolean).map(value => (upper ? value.toUpperCase() : value))
  // `factor` is the per-character width used only until the real font has
  // loaded. Wide faces (scripts) need a larger one or the first paint can
  // overflow before measurement replaces it.
  const estimate = Math.min(size, ...lines.map(value =>
    shrinkToFit(value, size, maxWidth, factor ?? (upper ? 0.72 : 0.42))))
  const [measured, setMeasured] = useState<number | null>(null)
  const key = lines.join('\n')
  useEffect(() => {
    const probe = ref.current?.querySelector(selector)
    if (!probe || typeof document === 'undefined' || !document.fonts) return
    let alive = true
    const font = getComputedStyle(probe).fontFamily
    Promise.all([document.fonts.load(`${size}px ${font}`, key || 'A'), document.fonts.ready]).then(() => {
      const ctx = alive ? document.createElement('canvas').getContext('2d') : null
      if (!ctx) return
      ctx.font = `400 ${size}px ${font}`
      const widthOf = (value: string) =>
        ctx.measureText(value).width
        + ([...value].length + 1) * track * size
        + (value.split(/\s+/).length - 1) * word * size
      const widest = Math.max(0, ...key.split('\n').map(widthOf))
      setMeasured(widest > 0 && Number.isFinite(widest) ? size * Math.min(1, maxWidth / widest) : null)
    }).catch(() => {})
    return () => { alive = false }
  }, [ref, selector, key, size, maxWidth, track, word])
  return measured ?? estimate
}

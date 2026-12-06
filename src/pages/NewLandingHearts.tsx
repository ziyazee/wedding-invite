import { useEffect, useRef } from 'react'

const HEART_PATH = 'M12 21s-8.5-5.2-8.5-11.4A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 3c0 6.2-8.5 11.4-8.5 11.4Z'
const SPRITE = 128
const SPRITE_SCALE = 4
const HEART_SPAN = 17 * SPRITE_SCALE

type Face = { front: HTMLCanvasElement; back: HTMLCanvasElement }
type Heart = {
  x: number; y: number; size: number; alpha: number; drift: number; wind: number
  swing: number; swingSpeed: number; phase: number
  flip: number; flipSpeed: number; rot: number; face: Face
  angle: number
}
type Layer = { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; dirty: boolean }

const hearts: Heart[] = []
const layers = new Set<Layer>()
let faces: Face[] | undefined
let frame = 0
let last = 0
let due = 0
let scrolled = 0
let backlog = 0

function paintHeart(style: number, back: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SPRITE
  const ctx = canvas.getContext('2d')!
  const path = new Path2D(HEART_PATH)
  const offset = (SPRITE - 24 * SPRITE_SCALE) / 2
  ctx.translate(offset, offset - SPRITE_SCALE)
  ctx.scale(SPRITE_SCALE, SPRITE_SCALE)

  const fill = style === 0 ? ctx.createLinearGradient(4, 5, 20, 21) : ctx.createRadialGradient(9, 9, 0, 12, 13, 12)
  const stops = [
    ['#fff0f3', '#efb7c5', '#c7728b'],
    ['#ffdbe4', '#e8829d', '#a23557'],
    ['#fff3d9', '#e9c08a', '#a7713f'],
  ][style]
  stops.forEach((color, index) => fill.addColorStop(index / 2, color))
  ctx.fillStyle = fill
  ctx.fill(path)

  ctx.save()
  ctx.clip(path)
  const shine = ctx.createRadialGradient(8.5, 9, 0, 8.5, 9, 7)
  shine.addColorStop(0, 'rgba(255, 255, 255, .75)')
  shine.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = shine
  ctx.fillRect(0, 0, 24, 24)
  ctx.restore()
  ctx.strokeStyle = 'rgba(255, 238, 243, .8)'
  ctx.lineWidth = .45
  ctx.stroke(path)

  if (back) {
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'source-atop'
    ctx.fillStyle = 'rgba(70, 12, 34, .42)'
    ctx.fillRect(0, 0, SPRITE, SPRITE)
  }
  return canvas
}

const getFaces = () => faces ??= [0, 1, 1, 0, 2].map(style => ({ front: paintHeart(style, false), back: paintHeart(style, true) }))
const random = (min: number, max: number) => min + Math.random() * (max - min)
const scaleFor = () => Math.min(1.1, Math.max(.62, window.innerHeight / 860)) * (window.innerWidth < 700 ? .78 : 1)
const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2)

function fall(y = -20) {
  const set = getFaces()
  const depth = Math.random()
  const power = scaleFor()
  hearts.push({
    x: Math.random() * window.innerWidth, y,
    size: (6 + depth * 11) * power, alpha: .5 + depth * .4, drift: random(34, 58) * power, wind: random(-6, 10) * power,
    swing: random(22, 56) * power, swingSpeed: random(1.1, 2), phase: random(0, 6.3),
    flip: random(0, 6.3), flipSpeed: random(.5, 1.2) * (Math.random() > .5 ? 1 : -1), rot: random(-.25, .25),
    face: set[Math.floor(Math.random() * set.length)],
    angle: 0,
  })
}

const spawnGap = () => .9 * Math.min(1.6, 1100 / window.innerWidth)

function step(dt: number) {
  const width = window.innerWidth
  const height = window.innerHeight
  const top = window.scrollY
  const moved = top - scrolled
  scrolled = top
  if (moved) {
    const band = Math.min(Math.abs(moved), height)
    backlog += band / (spawnGap() * 36 * scaleFor())
    for (; backlog >= 1; backlog--) fall(moved > 0 ? top + height - random(0, band) : top + random(0, band))
  }
  if (!document.hidden) {
    due -= dt
    if (due <= 0) { fall(top - 20); due = spawnGap() * random(.67, 1.33) }
  }
  for (let index = hearts.length - 1; index >= 0; index--) {
    const heart = hearts[index]
    heart.phase += heart.swingSpeed * dt
    const glide = Math.cos(heart.phase)
    heart.x += (glide * heart.swing * heart.swingSpeed + heart.wind) * dt
    heart.y += heart.drift * (.3 + .95 * glide * glide) * dt
    heart.angle = heart.rot + glide * .6
    const onScreen = heart.y - top
    if (onScreen > height + 60 || onScreen < -height * .5 || heart.x < -80 || heart.x > width + 80) { hearts.splice(index, 1); continue }
    heart.flip += heart.flipSpeed * dt
  }
}

function paint(layer: Layer) {
  const { canvas, ctx } = layer
  const ratio = pixelRatio()
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
  }
  const box = canvas.getBoundingClientRect()
  if (box.bottom <= 0 || box.top >= window.innerHeight) {
    if (layer.dirty) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); layer.dirty = false }
    return
  }
  layer.dirty = true
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  const unit = width / box.width || 1
  const top = box.top + window.scrollY

  for (const heart of hearts) {
    const turn = Math.cos(heart.flip)
    const drawn = heart.size * unit * SPRITE / HEART_SPAN
    ctx.globalAlpha = heart.alpha
    ctx.setTransform(ratio, 0, 0, ratio, (heart.x - box.left) * unit * ratio, (heart.y - top) * unit * ratio)
    ctx.rotate(heart.angle)
    ctx.scale(Math.max(Math.abs(turn), .14), 1)
    ctx.drawImage(turn >= 0 ? heart.face.front : heart.face.back, -drawn / 2, -drawn / 2, drawn, drawn)
  }
}

function tick(now: number) {
  const dt = Math.min((now - (last || now)) / 1000, .05)
  last = now
  step(dt)
  layers.forEach(paint)
  frame = layers.size ? requestAnimationFrame(tick) : 0
}

export function HeartField({ page = false }: { page?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const layer = { canvas, ctx, dirty: false }
    layers.add(layer)
    if (!frame) {
      scrolled = window.scrollY
      if (!hearts.length) for (let index = 0; index < Math.round(window.innerWidth / 120); index++) fall(scrolled + Math.random() * window.innerHeight)
      last = 0
      frame = requestAnimationFrame(tick)
    }
    return () => {
      layers.delete(layer)
      if (!layers.size) { cancelAnimationFrame(frame); frame = 0 }
    }
  }, [])

  return <canvas ref={ref} className={page ? 'nl-heart-field is-fixed' : 'nl-heart-field'} aria-hidden="true" />
}

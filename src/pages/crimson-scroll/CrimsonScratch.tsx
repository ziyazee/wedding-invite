import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { reducedMotion } from './CrimsonParts'

/* The scratch-off card. A cream foil is painted on a canvas over the revealed
   date; wiping 45% of it away (or pressing the button, for keyboard users)
   fades the foil out and fires `onReveal`. */

const BRUSH = 28
const CLEARED = 0.45
const PAPER = '#f8f2e8'

let grain: { w: number; h: number; canvas: HTMLCanvasElement } | null = null

/** Paper noise, cached per canvas size so a resize does not re-roll it. */
function paperGrain(width: number, height: number) {
  if (grain?.w === width && grain.h === height) return grain.canvas
  try {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return null
    ctx.fillStyle = PAPER
    ctx.fillRect(0, 0, width, height)
    const image = ctx.getImageData(0, 0, width, height)
    const data = image.data
    for (let i = 0; i < data.length; i += 4) {
      const shift = (Math.random() - 0.5) * 8
      data[i] = Math.min(255, Math.max(0, data[i] + shift))
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + shift))
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + shift))
    }
    ctx.putImageData(image, 0, 0)
    grain = { w: width, h: height, canvas }
    return canvas
  } catch { return null }
}

function paintFoil(canvas: HTMLCanvasElement, width: number, height: number, label: string) {
  const ratio = window.devicePixelRatio || 1
  canvas.width = Math.max(1, Math.round(width * ratio))
  canvas.height = Math.max(1, Math.round(height * ratio))
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return null
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.globalCompositeOperation = 'source-over'
  ctx.fillStyle = PAPER
  ctx.fillRect(0, 0, width, height)
  const noise = paperGrain(canvas.width, canvas.height)
  if (noise) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(noise, 0, 0); ctx.restore() }
  const cx = width / 2
  const cy = height / 2
  ctx.save(); ctx.strokeStyle = 'rgba(193,155,79,0.55)'; ctx.lineWidth = 0.8; ctx.strokeRect(10, 10, width - 20, height - 20); ctx.restore()
  ctx.save()
  ctx.fillStyle = 'rgba(160,120,60,0.55)'
  ctx.font = 'italic 22px "Cormorant Garamond", serif'
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillText('❧', cx, cy - 14)
  ctx.restore()
  ctx.save()
  ctx.font = '700 15px "Cinzel", serif'
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  const pillW = ctx.measureText(label).width + 30
  const pillH = 28
  const x = cx - pillW / 2
  const y = cy + 10 - pillH / 2
  const r = 8
  ctx.fillStyle = 'rgba(201,165,90,0.95)'
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + pillW, y, x + pillW, y + pillH, r)
  ctx.arcTo(x + pillW, y + pillH, x, y + pillH, r)
  ctx.arcTo(x, y + pillH, x, y, r)
  ctx.arcTo(x, y, x + pillW, y, r)
  ctx.closePath()
  ctx.fill()
  ctx.lineWidth = 1.2
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'
  ctx.strokeText(label, cx, cy + 10)
  ctx.fillStyle = '#7A2020'
  ctx.fillText(label, cx, cy + 10)
  ctx.restore()
  return ctx
}

export default function CrimsonScratch({ foilLabel, reveal, hint, buttonLabel, onReveal }: {
  foilLabel: string
  reveal: ReactNode
  hint: ReactNode
  buttonLabel: string
  onReveal: () => void
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onRevealRef = useRef(onReveal)
  onRevealRef.current = onReveal
  const [done, setDone] = useState(false)
  const doneRef = useRef(false)
  const finish = useRef<() => void>(() => {})

  useEffect(() => {
    if (doneRef.current) return
    const holder = wrap.current
    const canvas = canvasRef.current
    if (!holder || !canvas) return
    let ctx: CanvasRenderingContext2D | null = null
    let finished = false
    let dead = false
    let drawing = false
    let last: { x: number; y: number } | null = null
    let strokes = 0
    let size = { w: 0, h: 0 }
    let timer: ReturnType<typeof setTimeout> | undefined
    const calm = reducedMotion()

    const build = () => {
      const w = holder.offsetWidth
      const h = holder.offsetHeight
      if (!w || !h || dead || finished) return
      size = { w, h }
      ctx = paintFoil(canvas, w, h, foilLabel)
    }

    const spark = (x: number, y: number) => {
      if (calm) return
      const star = document.createElement('i')
      star.className = 'cs-scratch-spark'
      star.style.left = `${x + (Math.random() - 0.5) * 26}px`
      star.style.top = `${y + (Math.random() - 0.5) * 26}px`
      star.style.setProperty('--s', `${7 + Math.random() * 8}px`)
      holder.appendChild(star)
      setTimeout(() => star.remove(), 800)
    }

    const complete = () => {
      if (finished) return
      finished = true
      try { navigator.vibrate?.([25, 45, 25]) } catch { /* vibration is optional */ }
      canvas.style.transition = 'opacity 0.7s ease'
      canvas.style.opacity = '0'
      canvas.style.pointerEvents = 'none'
      doneRef.current = true
      setDone(true)
      timer = setTimeout(() => onRevealRef.current(), 700)
    }
    finish.current = complete

    const measure = () => {
      if (!ctx || finished) return
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
      let clear = 0
      let total = 0
      for (let i = 3; i < data.length; i += 16) { total += 1; if (data[i] < 30) clear += 1 }
      if (total && clear / total > CLEARED) complete()
    }

    const wipe = (x: number, y: number) => {
      if (!ctx || finished) return
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = '#000'
      ctx.strokeStyle = '#000'
      if (last) {
        ctx.lineWidth = BRUSH * 2
        ctx.lineCap = 'round'
        ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(x, y); ctx.stroke()
      }
      ctx.beginPath(); ctx.arc(x, y, BRUSH, 0, Math.PI * 2); ctx.fill()
      ctx.restore()
      last = { x, y }
      if (strokes % 3 === 0) spark(x, y)
      strokes += 1
      if (strokes % 4 === 0) measure()
    }

    const point = (event: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect()
      const source = 'touches' in event ? event.touches[0] : event
      return { x: source.clientX - rect.left, y: source.clientY - rect.top }
    }
    const down = (event: MouseEvent | TouchEvent) => {
      if (event.cancelable) event.preventDefault()
      drawing = true; last = null
      const p = point(event)
      wipe(p.x, p.y)
    }
    const move = (event: MouseEvent | TouchEvent) => {
      if (!drawing) return
      if (event.cancelable) event.preventDefault()
      const p = point(event)
      wipe(p.x, p.y)
    }
    const up = () => { if (drawing) measure(); drawing = false; last = null }

    canvas.addEventListener('mousedown', down)
    canvas.addEventListener('mousemove', move)
    canvas.addEventListener('mouseup', up)
    canvas.addEventListener('mouseleave', up)
    canvas.addEventListener('touchstart', down, { passive: false })
    canvas.addEventListener('touchmove', move, { passive: false })
    canvas.addEventListener('touchend', up)
    canvas.addEventListener('touchcancel', up)

    // Wait for the foil's fonts so the label is painted in them.
    const fonts = document.fonts
      ? Promise.all([document.fonts.load('700 15px "Cinzel"'), document.fonts.load('italic 22px "Cormorant Garamond"')]).catch(() => {})
      : Promise.resolve()
    fonts.then(() => requestAnimationFrame(() => requestAnimationFrame(build)))

    const observer = new ResizeObserver(() => {
      if (!ctx || finished) return
      if (holder.offsetWidth !== size.w || holder.offsetHeight !== size.h) build()
    })
    observer.observe(holder)
    const onFonts = () => { if (ctx && !finished && strokes === 0) build() }
    document.fonts?.addEventListener?.('loadingdone', onFonts)

    return () => {
      dead = true
      document.fonts?.removeEventListener?.('loadingdone', onFonts)
      clearTimeout(timer)
      observer.disconnect()
      canvas.removeEventListener('mousedown', down)
      canvas.removeEventListener('mousemove', move)
      canvas.removeEventListener('mouseup', up)
      canvas.removeEventListener('mouseleave', up)
      canvas.removeEventListener('touchstart', down)
      canvas.removeEventListener('touchmove', move)
      canvas.removeEventListener('touchend', up)
      canvas.removeEventListener('touchcancel', up)
    }
  }, [foilLabel])

  return (
    <>
      <div className="cs-scratch-wrap" ref={wrap}>
        <div className="cs-scratch-reveal">{reveal}</div>
        <canvas className="cs-scratch-canvas" ref={canvasRef} />
      </div>
      <div className={`cs-scratch-hint${done ? ' is-hidden' : ''}`}>{hint}</div>
      {!done && (
        <button type="button" className="cs-scratch-skip" onClick={() => finish.current()}>{buttonLabel}</button>
      )}
    </>
  )
}

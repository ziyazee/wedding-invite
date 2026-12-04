import { useEffect, useRef, useState } from 'react'
import { unit } from './pearlFit'

/** Share of the foil that must be cleared before the rest dissolves. */
const REVEAL_AT = 0.45
/** The pearl pill inside `pill-card.jpg`, as fractions of the image. */
const PILL = { x: 0.044, y: 0.269, w: 0.908, h: 0.452 }
const PILL_SRC = '/templates/pearl/pill-card.jpg'

/** A pearl pill the guest scratches away. The foil is the pill artwork itself,
 * drawn on a canvas clipped to the pill's shape. Without canvas support, or for
 * keyboard users, the button below reveals it too. `label`/`value` fill the
 * pill's face; without them the face is left out and `onReveal` lets the
 * caller show what the card was hiding. */
export default function PearlScratch({ label, value, onReveal, width = 620 }: {
  label?: string
  value?: string
  onReveal?: () => void
  /** Pill width in design units. */
  width?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => { if (revealed) onReveal?.() }, [revealed, onReveal])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d', { willReadFrequently: true })
    if (!canvas || !ctx) { setRevealed(true); return }

    const image = new Image()
    image.src = PILL_SRC
    let width = 0
    let height = 0
    let brush = 16
    let drawing = false
    let last: { x: number; y: number } | null = null
    let done = false

    const pillPath = () => {
      const r = height / 2
      ctx.beginPath()
      ctx.moveTo(r, 0)
      ctx.lineTo(width - r, 0)
      ctx.arc(width - r, r, r, -Math.PI / 2, Math.PI / 2)
      ctx.lineTo(r, height)
      ctx.arc(r, r, r, Math.PI / 2, (3 * Math.PI) / 2)
      ctx.closePath()
    }

    const paint = () => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width) return
      const dpr = window.devicePixelRatio || 1
      width = rect.width
      height = rect.height
      brush = Math.max(12, height * 0.16)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, width, height)
      ctx.save()
      pillPath()
      ctx.clip()
      if (image.complete && image.naturalWidth) {
        const { naturalWidth: iw, naturalHeight: ih } = image
        ctx.drawImage(image, PILL.x * iw, PILL.y * ih, PILL.w * iw, PILL.h * ih, 0, 0, width, height)
      } else {
        ctx.fillStyle = '#efe5da'
        ctx.fillRect(0, 0, width, height)
      }
      // Same face, colour and proportions as the ceremony pill titles.
      ctx.fillStyle = '#765b3f'
      const face = `'Pinyon Script', cursive`
      ctx.font = `${Math.round(width * 0.085)}px ${face}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('Scratch to reveal', width * 0.44, height * 0.52)
      ctx.restore()
    }

    const point = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      return { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }

    const erase = (from: { x: number; y: number }, to: { x: number; y: number }) => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineCap = 'round'
      ctx.lineWidth = brush * 2
      ctx.beginPath()
      ctx.moveTo(from.x, from.y)
      ctx.lineTo(to.x, to.y)
      ctx.stroke()
    }

    const check = () => {
      if (done) return
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      let clear = 0
      let total = 0
      for (let i = 3; i < data.length; i += 4 * 8) {
        total++
        if (data[i] < 40) clear++
      }
      // The corners outside the pill are always clear; count them as foil.
      const outside = 1 - (Math.PI * (height / 2) ** 2 + (width - height) * height) / (width * height)
      if (total && (clear / total - outside) / (1 - outside) > REVEAL_AT) {
        done = true
        setRevealed(true)
      }
    }

    const down = (event: PointerEvent) => {
      drawing = true
      canvas.setPointerCapture?.(event.pointerId)
      last = point(event)
      erase(last, last)
    }
    const move = (event: PointerEvent) => {
      if (!drawing || !last) return
      const next = point(event)
      erase(last, next)
      last = next
      check()
    }
    const up = () => { drawing = false; last = null; check() }

    image.onload = paint
    paint()
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { if (!done) paint() }) : null
    observer?.observe(canvas)
    document.fonts?.ready.then(() => { if (!done) paint() })
    // The canvas never triggers a font download itself, so ask for the face.
    document.fonts?.load("100px 'Pinyon Script'", 'Scratch to reveal').then(() => { if (!done) paint() }).catch(() => {})

    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    return () => {
      observer?.disconnect()
      image.onload = null
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="pl-scratch flex flex-col items-center">
      <div
        className={`pl-scratch-card relative ${revealed ? 'pl-scratch-done' : ''}`}
        style={{ width: unit(width), height: unit(width * (PILL.h * 720) / (PILL.w * 1280)) }}
      >
        {(label || value) && (
          <div
            className="pl-scratch-face absolute inset-0 flex flex-col items-center justify-center"
            aria-hidden={!revealed}
            aria-live="polite"
          >
            <span className="pl-e pl-soft" style={{ fontSize: unit(26), letterSpacing: '0.3em', paddingLeft: '0.3em' }}>
              {label}
            </span>
            <span
              className="pl-oval uppercase pl-name whitespace-nowrap"
              style={{
                fontSize: unit(Math.min(54, 500 / ((value ?? '').length * 0.62 || 1))),
                lineHeight: 1.2,
                letterSpacing: '0.06em',
              }}
            >
              {value}
            </span>
          </div>
        )}
        <canvas ref={canvasRef} aria-hidden="true" className="pl-scratch-foil absolute inset-0 h-full w-full" />
      </div>
      {!revealed && (
        <button
          type="button"
          className="pl-base pl-soft pl-scratch-skip"
          style={{ fontSize: unit(24), marginTop: unit(18) }}
          onClick={() => setRevealed(true)}
        >
          Tap here to reveal
        </button>
      )}
    </div>
  )
}

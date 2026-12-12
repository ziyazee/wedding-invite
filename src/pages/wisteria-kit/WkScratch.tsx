import { useCallback, useEffect, useRef, useState } from 'react'

export interface WkOpening {
  /** Opening box in percent of the frame artwork. */
  left: number
  top: number
  width: number
  height: number
  radius: string
}

interface WkScratchProps {
  frame: string
  /** Frame height / width. */
  aspect: number
  opening: WkOpening
  foil: string[]
  ink: string
  pattern: 'floral' | 'star'
  prompt: string
  promptSub: string
  buttonLabel: string
  burstColors: string[]
  weekday: string
  day: string
  monthYear: string
}

interface Bit {
  x: number
  y: number
  vx: number
  vy: number
  rot: number
  vr: number
  size: number
  color: string
  life: number
}

const FOIL_W = 320

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2
    const rr = i % 2 === 0 ? r : r * 0.46
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr)
  }
  ctx.closePath()
}

function drawFloret(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 5; i++) {
    const a = ((Math.PI * 2) / 5) * i
    ctx.ellipse(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5, r * 0.3, a, 0, Math.PI * 2)
  }
}

export default function WkScratch({
  frame,
  aspect,
  opening,
  foil,
  ink,
  pattern,
  prompt,
  promptSub,
  buttonLabel,
  burstColors,
  weekday,
  day,
  monthYear,
}: WkScratchProps) {
  const foilRef = useRef<HTMLCanvasElement | null>(null)
  const burstRef = useRef<HTMLCanvasElement | null>(null)
  const scratching = useRef(false)
  const lastPt = useRef<{ x: number; y: number } | null>(null)
  const [revealed, setRevealed] = useState(false)
  const foilH = Math.round((FOIL_W * (opening.height * aspect)) / opening.width)

  const paintFoil = useCallback(() => {
    const canvas = foilRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const w = canvas.width
    const h = canvas.height
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, w, h)

    const grad = ctx.createLinearGradient(0, 0, w, h)
    foil.forEach((c, i) => grad.addColorStop(i / Math.max(1, foil.length - 1), c))
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)

    ctx.strokeStyle = 'rgba(255,255,255,0.16)'
    ctx.lineWidth = 1
    for (let i = -h; i < w + h; i += 9) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i - h * 0.35, h)
      ctx.stroke()
    }

    ctx.fillStyle = 'rgba(255,255,255,0.22)'
    ctx.strokeStyle = 'rgba(255,255,255,0.32)'
    const gap = 46
    for (let y = gap / 2; y < h; y += gap) {
      for (let x = (y / gap) % 2 ? gap : gap / 2; x < w; x += gap) {
        if (pattern === 'star') {
          drawStar(ctx, x, y, 9)
          ctx.stroke()
        } else {
          drawFloret(ctx, x, y, 8)
          ctx.fill()
        }
      }
    }

    const sheen = ctx.createRadialGradient(w * 0.3, h * 0.25, 4, w * 0.3, h * 0.25, w * 0.9)
    sheen.addColorStop(0, 'rgba(255,255,255,0.4)')
    sheen.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = sheen
    ctx.fillRect(0, 0, w, h)

    ctx.fillStyle = ink
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = 'italic 500 26px "Cormorant Garamond", Georgia, serif'
    ctx.fillText(prompt, w / 2, h / 2 - 12)
    ctx.font = '600 12px "Jost", "Mulish", sans-serif'
    ctx.globalAlpha = 0.75
    ctx.fillText(promptSub.toUpperCase().split('').join(String.fromCharCode(8202)), w / 2, h / 2 + 20)
    ctx.globalAlpha = 1
  }, [foil, ink, pattern, prompt, promptSub])

  useEffect(() => {
    if (!revealed) paintFoil()
  }, [revealed, paintFoil])

  useEffect(() => {
    if (typeof document === 'undefined' || !document.fonts) return
    let alive = true
    document.fonts.ready.then(() => {
      if (alive && !revealed) paintFoil()
    })
    return () => {
      alive = false
    }
  }, [paintFoil, revealed])

  const fireBurst = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = burstRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const w = canvas.width
    const h = canvas.height
    const bits: Bit[] = Array.from({ length: 56 }, () => {
      const a = Math.random() * Math.PI * 2
      const s = 2 + Math.random() * 5
      return {
        x: w / 2,
        y: h / 2,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 2,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        size: 4 + Math.random() * 6,
        color: burstColors[Math.floor(Math.random() * burstColors.length)],
        life: 1,
      }
    })
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      let alive = false
      for (const b of bits) {
        if (b.life <= 0) continue
        alive = true
        b.x += b.vx
        b.y += b.vy
        b.vy += 0.09
        b.vx *= 0.985
        b.rot += b.vr
        b.life -= 0.013
        ctx.save()
        ctx.globalAlpha = Math.max(0, b.life)
        ctx.translate(b.x, b.y)
        ctx.rotate(b.rot)
        ctx.fillStyle = b.color
        if (pattern === 'star') {
          drawStar(ctx, 0, 0, b.size * 0.8)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.ellipse(0, 0, b.size, b.size * 0.55, 0, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }
      if (alive) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [burstColors, pattern])

  const finishReveal = useCallback(() => {
    setRevealed(prev => {
      if (!prev) fireBurst()
      return true
    })
  }, [fireBurst])

  const checkCleared = () => {
    const canvas = foilRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let clear = 0
    let total = 0
    for (let i = 3; i < data.length; i += 4 * 16) {
      total++
      if (data[i] < 128) clear++
    }
    if (total && clear / total >= 0.38) finishReveal()
  }

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = foilRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || revealed) return
    const rect = canvas.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * canvas.width
    const y = ((clientY - rect.top) / rect.height) * canvas.height
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 44
    ctx.beginPath()
    if (lastPt.current) {
      ctx.moveTo(lastPt.current.x, lastPt.current.y)
      ctx.lineTo(x, y)
    } else {
      ctx.moveTo(x, y)
      ctx.lineTo(x + 0.1, y + 0.1)
    }
    ctx.stroke()
    lastPt.current = { x, y }
  }

  const openingStyle = {
    left: `${opening.left}%`,
    top: `${opening.top}%`,
    width: `${opening.width}%`,
    height: `${opening.height}%`,
    borderRadius: opening.radius,
  }

  return (
    <div className="wk-scratch">
      <div className={`wk-scratch-frame${revealed ? ' is-revealed' : ''}`} style={{ aspectRatio: `1 / ${aspect}` }}>
        <div className="wk-scratch-under" style={openingStyle} aria-live="polite">
          <span className="wk-scratch-weekday">{weekday}</span>
          <strong className="wk-scratch-day">{day}</strong>
          <span className="wk-scratch-month">{monthYear}</span>
        </div>
        <canvas
          ref={foilRef}
          width={FOIL_W}
          height={foilH}
          className="wk-scratch-foil"
          style={openingStyle}
          onPointerDown={e => {
            if (revealed) return
            e.currentTarget.setPointerCapture(e.pointerId)
            scratching.current = true
            lastPt.current = null
            scratchAt(e.clientX, e.clientY)
          }}
          onPointerMove={e => {
            if (scratching.current) scratchAt(e.clientX, e.clientY)
          }}
          onPointerUp={() => {
            if (!scratching.current) return
            scratching.current = false
            lastPt.current = null
            checkCleared()
          }}
          onPointerCancel={() => {
            scratching.current = false
            lastPt.current = null
          }}
        />
        <img className="wk-scratch-art" src={frame} alt="" draggable={false} />
        <canvas ref={burstRef} width={420} height={Math.round(420 * aspect)} className="wk-scratch-burst" aria-hidden="true" />
      </div>
      {!revealed && (
        <button type="button" className="wk-btn wk-btn-ghost wk-scratch-btn" onClick={finishReveal}>
          {buttonLabel}
        </button>
      )}
    </div>
  )
}

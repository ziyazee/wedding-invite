import { useEffect, useRef } from 'react'

const COLOURS = ['#fbf6ee', '#ffffff', '#e3c48a', '#c9a46a', '#d9b8a8', '#b8916a']
/** Pieces per popper. */
const COUNT = 80
const LIFE_MS = 2800

type Piece = {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  spin: number
  flutter: number
  colour: string
  /** 0 ribbon, 1 pearl, 2 square */
  shape: 0 | 1 | 2
}

/** Two party poppers fired from the section's bottom corners when `fire` turns
 * true. Drawn on a canvas over the section; skipped under reduced motion. */
export default function PearlConfetti({ fire }: { fire: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!fire) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const rect = canvas.getBoundingClientRect()
    if (!rect.width) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = rect.width
    const height = rect.height
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const scale = width / 400
    const pieces: Piece[] = []
    for (const side of [-1, 1]) {
      const originX = side < 0 ? width * 0.04 : width * 0.96
      const originY = height * 0.94
      for (let i = 0; i < COUNT; i++) {
        const angle = -Math.PI / 2 - side * (0.2 + Math.random() * 0.55)
        const speed = (7 + Math.random() * 7) * scale
        pieces.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: (5 + Math.random() * 6) * scale,
          rot: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.3,
          flutter: Math.random() * Math.PI * 2,
          colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
          shape: (Math.random() < 0.5 ? 0 : Math.random() < 0.6 ? 1 : 2) as Piece['shape'],
        })
      }
    }

    const gravity = 0.2 * scale
    let frame = 0
    let start = 0
    let last = 0

    const draw = (now: number) => {
      if (!start) start = last = now
      const elapsed = now - start
      const dt = Math.min(2, (now - last) / (1000 / 60))
      last = now
      const fade = Math.max(0, Math.min(1, 1 - (elapsed - LIFE_MS * 0.6) / (LIFE_MS * 0.4)))

      ctx.clearRect(0, 0, width, height)
      ctx.globalAlpha = fade
      for (const piece of pieces) {
        piece.vx *= 0.985 ** dt
        piece.vy = piece.vy * 0.985 ** dt + gravity * dt
        piece.x += piece.vx * dt
        piece.y += piece.vy * dt
        piece.rot += piece.spin * dt
        piece.flutter += 0.18 * dt

        ctx.save()
        ctx.translate(piece.x, piece.y)
        ctx.rotate(piece.rot)
        ctx.fillStyle = piece.colour
        if (piece.shape === 1) {
          ctx.beginPath()
          ctx.arc(0, 0, piece.size * 0.32, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = 'rgba(150, 120, 80, 0.35)'
          ctx.lineWidth = 0.6
          ctx.stroke()
        } else {
          ctx.scale(1, Math.cos(piece.flutter))
          const h = piece.shape === 0 ? piece.size * 0.38 : piece.size * 0.7
          ctx.fillRect(-piece.size / 2, -h / 2, piece.size, h)
        }
        ctx.restore()
      }

      if (elapsed < LIFE_MS) frame = requestAnimationFrame(draw)
      else ctx.clearRect(0, 0, width, height)
    }

    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      ctx.clearRect(0, 0, width, height)
    }
  }, [fire])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ zIndex: 2 }}
    />
  )
}

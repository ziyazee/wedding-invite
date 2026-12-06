import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, ReactElement, RefObject } from 'react'

/* Non-text ornaments and behaviours for Crimson Scroll. Everything here is the
   template's own; nothing is imported from another template. */

export const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

/** True while `ref` is on screen (always true without IntersectionObserver). */
export function useInView(ref: RefObject<Element | null>, rootMargin = '0px') {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!('IntersectionObserver' in window)) { setSeen(true); return }
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting && entry.intersectionRatio > 0), { rootMargin, threshold: [0, 0.01] })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, rootMargin])
  return seen
}

/** Flips to true once, the first time `threshold` of the element is visible. */
export function useRevealOnce<T extends HTMLElement>(threshold = 0.1) {
  const ref = useRef<T>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element || shown) return
    if (!('IntersectionObserver' in window)) { setShown(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setShown(true); observer.disconnect() }
    }, { threshold })
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, shown])
  return [ref, shown] as const
}

/* ------------------------------------------------------------------- seal -- */

const SEAL_EDGE = (() => {
  const points = Array.from({ length: 20 }, (_, index) => {
    const angle = index / 20 * Math.PI * 2
    const radius = 45 + Math.sin(index * 2.7) * 1.8 + Math.cos(index * 1.3) * 1.4 + (index % 6 === 0 ? 2.4 : 0)
    return [50 + Math.cos(angle) * radius, 50 + Math.sin(angle) * radius] as const
  })
  const mid = (a: readonly [number, number], b: readonly [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as const
  const text = (p: readonly [number, number]) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`
  let path = `M${text(mid(points[19], points[0]))}`
  points.forEach((point, index) => { path += ` Q${text(point)} ${text(mid(point, points[(index + 1) % 20]))}` })
  return `${path}Z`
})()

/** Red wax seal carrying the couple's initials. */
export function Seal({ first, second, className = '' }: { first: string; second: string; className?: string }) {
  const uid = useId().replace(/:/g, '')
  const a = (first.trim()[0] || '').toUpperCase()
  const b = (second.trim()[0] || '').toUpperCase()
  const mono = (dx: number, dy: number, fill: string) => (
    <text x={50 + dx} y={59 + dy} textAnchor="middle" fill={fill}>
      {a}<tspan className="cs-seal-amp" dx="1" dy="-2">&amp;</tspan><tspan dx="1" dy="2">{b}</tspan>
    </text>
  )
  return (
    <svg className={`cs-seal ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id={`w${uid}`} cx="36%" cy="30%" r="78%">
          <stop offset="0" stopColor="#d24a43" />
          <stop offset="0.42" stopColor="#a11f1f" />
          <stop offset="1" stopColor="#560909" />
        </radialGradient>
      </defs>
      <path d={SEAL_EDGE} fill={`url(#w${uid})`} />
      <circle cx="50" cy="50" r="33" fill="none" stroke="rgba(60,0,0,.45)" strokeWidth="2.2" />
      <circle cx="50" cy="51.2" r="33" fill="none" stroke="rgba(255,190,170,.22)" strokeWidth="1" />
      <circle cx="50" cy="50" r="29" fill="none" stroke="rgba(60,0,0,.25)" strokeWidth="0.8" strokeDasharray="1.4 2.2" />
      <g className="cs-seal-mono">{mono(-0.7, -0.7, 'rgba(50,0,0,.55)')}{mono(0.7, 0.7, 'rgba(255,200,180,.28)')}{mono(0, 0, '#8d1717')}</g>
      <ellipse cx="36" cy="28" rx="14" ry="7" fill="rgba(255,255,255,.13)" transform="rotate(-28 36 28)" />
    </svg>
  )
}

/* ----------------------------------------------------------------- sparkles -- */

const STAR = 'M12 0C12.9 7.2 16.8 11.1 24 12C16.8 12.9 12.9 16.8 12 24C11.1 16.8 7.2 12.9 0 12C7.2 11.1 11.1 7.2 12 0Z'

type Twinkle = { left: number; top: number; size: number; delay: number; duration: number }

export function Sparkles({ count = 14, className = '', active = true }: { count?: number; className?: string; active?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  const [stars] = useState<Twinkle[]>(() => Array.from({ length: count }, () => ({
    left: 4 + Math.random() * 92, top: 4 + Math.random() * 92, size: 7 + Math.random() * 11, delay: Math.random() * 7, duration: 3 + Math.random() * 4,
  })))
  return (
    <div ref={ref} className={`cs-sparkles ${className}`} data-on={active && visible ? '' : undefined} aria-hidden="true">
      {stars.map((star, index) => (
        <i key={index} style={{ left: `${star.left}%`, top: `${star.top}%`, width: star.size, height: star.size, animationDelay: `-${star.delay}s`, animationDuration: `${star.duration}s` }}>
          <svg viewBox="0 0 24 24"><path d={STAR} /></svg>
        </i>
      ))}
    </div>
  )
}

/* ----------------------------------------------------------------- lantern -- */

export function Lantern({ style }: { style: CSSProperties }) {
  const uid = useId().replace(/:/g, '')
  const metal = `url(#lg${uid})`
  return (
    <div className="cs-lantern" style={style} aria-hidden="true">
      <span className="cs-lantern-chain" />
      <span className="cs-lantern-glow" />
      <svg viewBox="0 0 60 110">
        <defs>
          <linearGradient id={`lg${uid}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#7a4f19" />
            <stop offset="0.42" stopColor="#f3d28a" />
            <stop offset="0.7" stopColor="#b5832f" />
            <stop offset="1" stopColor="#6e4615" />
          </linearGradient>
          <radialGradient id={`lw${uid}`} cx="50%" cy="55%" r="62%">
            <stop offset="0" stopColor="#fff6d8" />
            <stop offset="0.35" stopColor="#ffd27a" />
            <stop offset="0.75" stopColor="#e08a2c" />
            <stop offset="1" stopColor="#8f3a12" />
          </radialGradient>
        </defs>
        <circle cx="30" cy="5" r="3.6" fill="none" stroke={metal} strokeWidth="1.6" />
        <path d="M20 22Q30 5 40 22Z" fill={metal} />
        <rect x="15" y="21" width="30" height="5" rx="1.5" fill={metal} />
        <path className="cs-lantern-glass" d="M17 26H43L47 50L43 76H17L13 50Z" fill={`url(#lw${uid})`} />
        <path d="M17 26L13 50L17 76M43 26L47 50L43 76M30 26V76M13 50H47" fill="none" stroke={metal} strokeWidth="1.4" />
        <path d="M18.5 47V36Q18.5 30 23.5 28.8Q28.5 30 28.5 36V47M31.5 47V36Q31.5 30 36.5 28.8Q41.5 30 41.5 36V47" fill="none" stroke={metal} strokeWidth="0.9" opacity="0.9" />
        <path d="M23.5 55L27 63L23.5 71L20 63ZM36.5 55L40 63L36.5 71L33 63Z" fill="none" stroke={metal} strokeWidth="0.9" />
        <rect x="15" y="75" width="30" height="5" rx="1.5" fill={metal} />
        <path d="M19 80H41L30 95Z" fill={metal} />
        <circle cx="30" cy="98" r="2.6" fill={metal} />
        <path d="M30 100.5V108" stroke={metal} strokeWidth="1.2" />
      </svg>
    </div>
  )
}

/* ------------------------------------------------------------------ leaves -- */

/** Petals of a flower, arranged around the centre of a 24-unit box. */
const flowerPetals = (fill: string, count: number, cy: number, rx: number, ry: number) =>
  Array.from({ length: count }, (_, index) => (
    <ellipse key={index} cx="12" cy={cy} rx={rx} ry={ry} fill={fill} opacity="0.9" transform={`rotate(${360 / count * index} 12 12)`} />
  ))

const FLOWER_SHAPES: ((fill: string) => ReactElement)[] = [
  // Five-petal blossom with a gold centre.
  fill => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">{flowerPetals(fill, 5, 7, 4, 5.5)}<circle cx="12" cy="12" r="2.2" fill="#e8c870" /></svg>,
  // Six-petal bloom with an ivory centre.
  fill => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">{flowerPetals(fill, 6, 6.5, 3, 5)}<circle cx="12" cy="12" r="1.8" fill="#f8eeda" /></svg>,
  // Eight narrow pointed petals, like a star-shaped bloom.
  fill => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">{flowerPetals(fill, 8, 5, 2.2, 6)}<circle cx="12" cy="12" r="1.6" fill="#7a1515" /></svg>,
]
const FLOWER_COLORS = ['#8b1a1a', '#a01c1c', '#c0392b', '#d4737a', '#b52222']

type Petal = { shape: number; color: string; size: number; left: number; delay: number; duration: number; drift: number; spin: number }

/** Rose petals drifting down a section. Runs only while the section is on
 * screen, and not at all under reduced motion. */
export function Petals({ count = 20, active = true }: { count?: number; active?: boolean }) {
  const [petals] = useState<Petal[]>(() => Array.from({ length: count }, () => ({
    shape: Math.floor(Math.random() * FLOWER_SHAPES.length),
    color: FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)],
    size: 10 + Math.random() * 10,
    left: Math.random() * 100,
    delay: Math.random() * 20,
    duration: 14 + Math.random() * 14,
    drift: (Math.random() - 0.5) * 70,
    spin: 360 + Math.random() * 360,
  })))
  const root = useRef<HTMLDivElement>(null)
  const players = useRef<Animation[]>([])
  const visible = useInView(root)
  const run = active && visible
  const runRef = useRef(run)
  runRef.current = run

  useEffect(() => {
    const element = root.current
    if (!element?.animate || reducedMotion()) return
    let height = 0
    const build = () => {
      const next = element.offsetHeight
      if (!next || Math.abs(next - height) < 60) return
      height = next
      players.current.forEach(player => player.cancel())
      players.current = [...element.children].map((leaf, index) => {
        const petal = petals[index]
        const player = leaf.animate([
          { transform: 'translateY(-30px) rotate(0deg) translateX(0px)', opacity: 0 },
          { opacity: 0.88, offset: 0.08 },
          { opacity: 0.65, offset: 0.88 },
          { transform: `translateY(${next + 40}px) rotate(${petal.spin}deg) translateX(${petal.drift}px)`, opacity: 0 },
        ], { duration: petal.duration * 1000, delay: -petal.delay * 1000, iterations: Infinity, easing: 'linear' })
        if (!runRef.current) player.pause()
        return player
      })
    }
    build()
    const observer = new ResizeObserver(build)
    observer.observe(element)
    return () => { observer.disconnect(); players.current.forEach(player => player.cancel()); players.current = [] }
  }, [petals])

  useEffect(() => { players.current.forEach(player => run ? player.play() : player.pause()) }, [run])

  return (
    <div className="cs-petals" ref={root} aria-hidden="true">
      {petals.map((petal, index) => (
        <div key={index} className="cs-petal" style={{ left: `${petal.left}%`, width: `${petal.size}px`, height: `${petal.size * 1.5}px` }}>
          {FLOWER_SHAPES[petal.shape](petal.color)}
        </div>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- confetti -- */

const CONFETTI_COLORS = ['#c9a45a', '#8b1a1a', '#f8eeda', '#d4a0a0', '#7a2020', '#e8c870']
const HEART_COLORS = ['#b31f2e', '#d23a4a', '#8b1a1a', '#e8c870']
const CONFETTI_SHAPES = ['rect', 'rect', 'rect', 'heart', 'heart', 'petal'] as const
const CONFETTI_HOLD = 4000
const pick = <T,>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)]

type Piece = { shape: (typeof CONFETTI_SHAPES)[number]; x: number; y: number; w: number; h: number; color: string; rot: number; rotV: number; vx: number; vy: number; sway: number }

function heart(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath()
  ctx.moveTo(0, size * 0.3)
  ctx.bezierCurveTo(-size * 0.05, size * 0.25, -size * 0.5, 0, -size * 0.5, -size * 0.25)
  ctx.bezierCurveTo(-size * 0.5, -size * 0.55, -size * 0.1, -size * 0.6, 0, -size * 0.3)
  ctx.bezierCurveTo(size * 0.1, -size * 0.6, size * 0.5, -size * 0.55, size * 0.5, -size * 0.25)
  ctx.bezierCurveTo(size * 0.5, 0, size * 0.05, size * 0.25, 0, size * 0.3)
  ctx.fill()
}

function drawPiece(ctx: CanvasRenderingContext2D, piece: Piece) {
  ctx.fillStyle = piece.color
  if (piece.shape === 'heart') heart(ctx, piece.w)
  else if (piece.shape === 'petal') { ctx.beginPath(); ctx.ellipse(0, 0, piece.w * 0.32, piece.w * 0.55, 0, 0, Math.PI * 2); ctx.fill() }
  else ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h)
}

/** Fires one burst each time `trigger` increments. */
export function Confetti({ trigger }: { trigger: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!trigger) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    const pieces: Piece[] = Array.from({ length: 130 }, () => {
      const shape = pick(CONFETTI_SHAPES)
      return {
        shape, x: Math.random() * canvas.width, y: -10 - Math.random() * canvas.height * 0.4,
        w: shape === 'rect' ? 5 + Math.random() * 8 : 10 + Math.random() * 8, h: 3 + Math.random() * 4,
        color: pick(shape === 'heart' ? HEART_COLORS : CONFETTI_COLORS),
        rot: Math.random() * Math.PI * 2, rotV: (Math.random() - 0.5) * (shape === 'heart' ? 0.05 : 0.13),
        vx: (Math.random() - 0.5) * 2.5, vy: 1.8 + Math.random() * 3, sway: Math.random() * Math.PI * 2,
      }
    })
    const started = Date.now()
    let frame = 0
    const tick = () => {
      const elapsed = Date.now() - started
      const fade = Math.max(0, 1 - (elapsed - CONFETTI_HOLD) / 1500)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let alive = false
      for (const piece of pieces) {
        piece.sway += 0.05
        piece.x += piece.vx + (piece.shape === 'rect' ? 0 : Math.sin(piece.sway) * 0.8)
        piece.y += piece.vy
        piece.rot += piece.rotV
        piece.vy += piece.shape === 'rect' ? 0.055 : 0.035
        if (piece.y > canvas.height + 20) continue
        const alpha = elapsed < CONFETTI_HOLD ? 0.92 : 0.92 * fade
        if (alpha <= 0) continue
        alive = true
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.translate(piece.x, piece.y)
        ctx.rotate(piece.rot)
        drawPiece(ctx, piece)
        ctx.restore()
      }
      if (alive && fade > 0) frame = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [trigger])
  return <canvas className="cs-confetti" ref={ref} aria-hidden="true" />
}

/* ------------------------------------------------------------ tap sparkles -- */

/** A small gold star burst wherever the guest taps or clicks. */
export function TapSparkles() {
  useEffect(() => {
    if (reducedMotion()) return
    const layer = document.createElement('div')
    layer.className = 'cs-tap-sparkles'
    layer.setAttribute('aria-hidden', 'true')
    document.body.appendChild(layer)
    let last = 0
    const onClick = (event: MouseEvent) => {
      if (!event.detail) return
      const now = performance.now()
      if (now - last < 120) return
      last = now
      const total = 8
      for (let i = 0; i < total; i += 1) {
        const star = document.createElement('i')
        star.className = 'cs-star'
        star.style.left = `${event.clientX}px`
        star.style.top = `${event.clientY}px`
        star.style.setProperty('--a', `${360 / total * i + Math.random() * 30}deg`)
        star.style.setProperty('--d', `${22 + Math.random() * 26}px`)
        star.style.setProperty('--s', `${5 + Math.random() * 6}px`)
        star.style.setProperty('--t', `${0.55 + Math.random() * 0.25}s`)
        layer.appendChild(star)
        setTimeout(() => star.remove(), 900)
      }
    }
    document.addEventListener('click', onClick, { passive: true })
    return () => { document.removeEventListener('click', onClick); layer.remove() }
  }, [])
  return null
}

/* ------------------------------------------------------------------- music -- */

/** The order's chosen track. Starts from the envelope tap (a user gesture); if
 * the cover is skipped, the first gesture anywhere starts it. A guest who
 * pauses it is not interrupted again. */
export function useMusic(src: string | undefined, startOnFirstGesture: boolean) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const paused = useRef(false)
  const resume = useRef(false)
  const ramp = useRef<number>(0)

  const fadeIn = (element: HTMLAudioElement) => {
    window.clearInterval(ramp.current)
    element.volume = 0.05
    ramp.current = window.setInterval(() => {
      element.volume = Math.min(1, element.volume + 0.05)
      if (element.volume >= 1) window.clearInterval(ramp.current)
    }, 70)
  }

  const start = useCallback(() => {
    const element = audio.current
    if (!element || !src) return
    paused.current = false
    if (!element.paused) return
    element.muted = false
    element.play().then(() => fadeIn(element)).catch(() => {})
  }, [src])

  const toggle = useCallback(() => {
    const element = audio.current
    if (!element) return
    if (element.paused) start()
    else { paused.current = true; element.pause() }
  }, [start])

  useEffect(() => {
    const element = audio.current
    if (!element) return
    const sync = () => setPlaying(!element.paused)
    const onVisibility = () => {
      if (document.hidden) { if (!element.paused) { resume.current = true; element.pause() } }
      else if (resume.current && !paused.current) { resume.current = false; element.play().then(() => fadeIn(element)).catch(() => {}) }
    }
    element.addEventListener('play', sync)
    element.addEventListener('pause', sync)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      element.removeEventListener('play', sync)
      element.removeEventListener('pause', sync)
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearInterval(ramp.current)
      element.pause()
    }
  }, [src])

  useEffect(() => {
    if (!startOnFirstGesture || !src) return
    const events = ['pointerup', 'touchend', 'click', 'keydown'] as const
    const onGesture = (event: Event) => {
      if ((event.target as Element | null)?.closest?.('.cs-music')) return
      if (paused.current) return
      start()
      events.forEach(name => document.removeEventListener(name, onGesture, true))
    }
    events.forEach(name => document.addEventListener(name, onGesture, { capture: true, passive: true }))
    return () => events.forEach(name => document.removeEventListener(name, onGesture, true))
  }, [startOnFirstGesture, src, start])

  return { audio, playing, start, toggle }
}

import { Fragment, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

export interface WkDial {
  /** Hand overlay box as percentages of the artwork: left/top of the box, size = box width. */
  left: number
  top: number
  size: number
}

interface WkHangingClockProps {
  src: string
  /** Artwork height / width. */
  aspect: number
  dial: WkDial
  targetEpoch: number
  labelDate: string
  doneText: string
  variant: 'garden' | 'nikah'
}

const UNITS = [
  { key: 'd', label: 'Days', div: 86400000, mod: Infinity },
  { key: 'h', label: 'Hours', div: 3600000, mod: 24 },
  { key: 'm', label: 'Minutes', div: 60000, mod: 60 },
  { key: 's', label: 'Seconds', div: 1000, mod: 60 },
] as const

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export default function WkHangingClock({
  src,
  aspect,
  dial,
  targetEpoch,
  labelDate,
  doneText,
  variant,
}: WkHangingClockProps) {
  const [now, setNow] = useState(() => Date.now())
  const hangRef = useRef<HTMLDivElement | null>(null)
  const kickRef = useRef<(dir: number) => void>(() => {})

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    const el = hangRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let angle = 0
    let vel = 0
    let tilt = 0
    let raf = 0
    let last = 0
    let visible = false
    let greeted = false
    let lastY = window.scrollY

    const step = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016
      last = t
      const target = tilt + Math.sin(t / 1600) * 0.9
      vel += (-(angle - target) * 13 - vel * 0.85) * dt
      angle += vel * dt
      el.style.transform = `rotate(${angle.toFixed(3)}deg)`
      raf = requestAnimationFrame(step)
    }
    const start = () => {
      if (raf) return
      last = 0
      raf = requestAnimationFrame(step)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onScroll = () => {
      const y = window.scrollY
      const d = y - lastY
      lastY = y
      if (visible) vel += clamp(d * 0.32, -26, 26)
    }
    const onOrient = (e: DeviceOrientationEvent) => {
      tilt = clamp((e.gamma ?? 0) * 0.3, -8, 8)
    }
    kickRef.current = dir => {
      vel += 46 * dir
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) {
        start()
        if (!greeted) {
          greeted = true
          vel += 34
        }
      } else {
        stop()
      }
    })
    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('deviceorientation', onOrient)
    return () => {
      io.disconnect()
      stop()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('deviceorientation', onOrient)
    }
  }, [])

  const local = now - new Date(now).getTimezoneOffset() * 60000
  const secIndex = Math.floor(local / 1000) % 60
  const secAngle = secIndex * 6
  const minAngle = ((local / 60000) % 60) * 6
  const hourAngle = ((local / 3600000) % 12) * 30

  const remaining = Math.max(0, targetEpoch - now)
  const done = remaining <= 0

  return (
    <div className={`wk-clock wk-clock-${variant}`}>
      <div
        className="wk-clock-hang"
        ref={hangRef}
        style={{ aspectRatio: `1 / ${aspect}` }}
        onPointerDown={e => {
          const r = e.currentTarget.getBoundingClientRect()
          kickRef.current(e.clientX < r.left + r.width / 2 ? 1 : -1)
        }}
      >
        <span className="wk-shine wk-clock-art" style={{ '--wk-mask': `url(${src})` } as CSSProperties}>
          <img src={src} alt="" draggable={false} />
        </span>
        <svg
          className="wk-hands"
          viewBox="-100 -100 200 200"
          aria-hidden="true"
          style={{ left: `${dial.left}%`, top: `${dial.top}%`, width: `${dial.size}%` }}
        >
          <g style={{ transform: `rotate(${hourAngle}deg)` }}>
            <path className="wk-hand" d="M0 12 L-3.4 0 L-1.6 -26 L0 -46 L1.6 -26 L3.4 0 Z" />
            <circle className="wk-hand-ring" cy="-27" r="5.2" />
          </g>
          <g style={{ transform: `rotate(${minAngle}deg)` }}>
            <path className="wk-hand" d="M0 14 L-2.6 0 L-1.1 -48 L0 -68 L1.1 -48 L2.6 0 Z" />
            <circle className="wk-hand-ring" cy="-48" r="4" />
          </g>
          <g
            className={secIndex === 0 ? '' : 'wk-hand-tick'}
            style={{ transform: `rotate(${secAngle}deg)` }}
          >
            <line className="wk-hand-sec" x1="0" y1="18" x2="0" y2="-74" />
            <circle className="wk-hand-sec-dot" cy="18" r="3.4" />
          </g>
          <circle className="wk-hand-cap" r="4.6" />
        </svg>
      </div>

      <div className="wk-count" role="timer" aria-live="off">
        {done ? (
          <p className="wk-count-done">{doneText}</p>
        ) : (
          UNITS.map((u, i) => {
            const raw = Math.floor(remaining / u.div)
            const value = u.mod === Infinity ? raw : raw % u.mod
            const text = String(value).padStart(2, '0')
            return (
              <Fragment key={u.key}>
                {i > 0 && <i className="wk-count-sep" aria-hidden="true" />}
                <div className="wk-count-cell">
                  <span className="wk-count-num" key={text}>
                    {text}
                  </span>
                  <span className="wk-count-label">{u.label}</span>
                </div>
              </Fragment>
            )
          })
        )}
      </div>
      <p className="wk-count-date">{labelDate}</p>
    </div>
  )
}

/* Countdown — the sunken chahar-bagh court. Four gilded sixteen-point medallions with sage enamel bands sit on
   a drawn geometric rail in the clear upper plaster; the octagonal fountain shows below.
   Animation: In shaa Allah settles as one block, the rail draws outward from the centre, plaques set in
   with a quarter-turn, the seconds ring sweeps and digits soften in (no vertical roll). */

import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap, useGSAP, reveal, useCountdown, pad2, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { Arabic, khatamPath, starPath } from '../ornaments'
import './countdown.css'

const IN_SHAA_ALLAH = 'إِن شَاءَ ٱللَّٰهُ'

function Digits({ value, animate }: { value: string; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    if (!animate || !ref.current) return
    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0.25, scale: 0.88 },
      { opacity: 1, scale: 1, duration: 0.5, ease: EASE.out },
    )
    return () => {
      tween.kill()
    }
  }, [value, animate])
  return (
    <span ref={ref} className={`sgn-unit__num${value.length > 2 ? ' is-long' : ''}`}>
      {value}
    </span>
  )
}

const C = 60
const BEADS = Array.from({ length: 24 }, (_, i) => {
  const a = (Math.PI * 2 * i) / 24
  return { x: (C + 36 * Math.cos(a)).toFixed(2), y: (C + 36 * Math.sin(a)).toFixed(2) }
})
const STAR_GILT = starPath(16, 54, 46.5, C, C)
const STAR_STONE = starPath(16, 51.5, 44.5, C, C)
const LATTICE = khatamPath(46, C, C)

/** A gilded countdown medallion: a sixteen-point brass star with an ivory inlay and a slowly turning
 *  khatam lattice, a sage enamel band set with gold beads that carries the progress arc, and an
 *  enamel face for the digits. A small khatam finial crowns it. */
function Medallion({ frac, sweeping, children }: { frac: number; sweeping: boolean; children: ReactNode }) {
  const id = useId().replace(/:/g, '')
  return (
    <span className="sgn-medal">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E3C98F" />
            <stop offset="0.45" stopColor="#B08A4A" />
            <stop offset="0.7" stopColor="#D6BB7E" />
            <stop offset="1" stopColor="#785C32" />
          </linearGradient>
          <radialGradient id={`${id}f`} cx="0.42" cy="0.36" r="0.75">
            <stop offset="0" stopColor="#FFFDF6" />
            <stop offset="0.7" stopColor="#F6F1E4" />
            <stop offset="1" stopColor="#E6DCC6" />
          </radialGradient>
          <radialGradient id={`${id}s`} cx="0.5" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#6F7F42" />
            <stop offset="1" stopColor="#46532B" />
          </radialGradient>
        </defs>
        <path d={STAR_GILT} fill={`url(#${id}g)`} />
        <path className="sgn-medal__stone" d={STAR_STONE} />
        <g className="sgn-medal__lattice">
          <path d={LATTICE} />
          <path d={LATTICE} transform={`rotate(22.5 ${C} ${C})`} />
        </g>
        <circle cx={C} cy={C} r="40" fill={`url(#${id}g)`} />
        <circle cx={C} cy={C} r="38.6" fill={`url(#${id}s)`} />
        {BEADS.map((b, i) => (
          <circle key={i} className="sgn-medal__bead" cx={b.x} cy={b.y} r="0.95" />
        ))}
        <circle
          className={`sgn-medal__arc${sweeping ? ' is-sweeping' : ''}`}
          cx={C}
          cy={C}
          r="36"
          pathLength="1"
          transform={`rotate(-90 ${C} ${C})`}
          style={{ strokeDashoffset: 1 - frac }}
        />
        <circle cx={C} cy={C} r="33.4" fill={`url(#${id}g)`} />
        <circle cx={C} cy={C} r="32.2" fill={`url(#${id}f)`} />
        <circle className="sgn-medal__dots" cx={C} cy={C} r="29" />
        <path d={khatamPath(4.2, C, 4.6)} fill={`url(#${id}g)`} />
        <circle cx={C} cy="4.6" r="1.3" fill="#FFFDF6" />
      </svg>
      <span className="sgn-medal__face">{children}</span>
    </span>
  )
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sgn-countdown__insha', { trigger: ref.current, start: 'top 72%', duration: 1.6 })
      reveal('.sgn-countdown .sgn-eyebrow, .sgn-countdown .sgn-title', { trigger: ref.current, start: 'top 70%', stagger: 0.14, delay: 0.25 })
      gsap.from('.sgn-countdown__rail .sgn-draw', {
        strokeDashoffset: 1,
        duration: 1.8,
        stagger: 0.08,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: '.sgn-countdown__plaques', start: 'top 86%', once: true },
      })
      gsap.from('.sgn-medal', {
        opacity: 0,
        scale: 0.6,
        rotation: -30,
        duration: 1.3,
        stagger: 0.12,
        ease: EASE.expo,
        scrollTrigger: { trigger: '.sgn-countdown__plaques', start: 'top 84%', once: true },
      })
      reveal('.sgn-unit__label', { trigger: '.sgn-countdown__plaques', stagger: 0.1, delay: 0.5 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  const units = [
    { key: 'days', label: 'Days', value: t.days, frac: Math.min(t.days / 365, 1), live: false },
    { key: 'hours', label: 'Hours', value: t.hours, frac: t.hours / 24, live: false },
    { key: 'mins', label: 'Minutes', value: t.minutes, frac: t.minutes / 60, live: false },
    { key: 'secs', label: 'Seconds', value: t.seconds, frac: (t.seconds + 1) / 60, live: true },
  ]

  return (
    <section ref={ref} className="sgn-section sgn-countdown" aria-label="Countdown">
      <div className="sgn-section__inner">
        <Arabic text={IN_SHAA_ALLAH} className="sgn-countdown__insha" />
        <p className="sgn-eyebrow">In shaa Allah</p>
        <h2 className="sgn-title">
          We look forward to <em>celebrating</em> with you
        </h2>

        {t.ended ? (
          <p className="sgn-countdown__ended">Alhamdulillah, the celebration has begun</p>
        ) : (
          <div className="sgn-countdown__plaques">
            <svg className="sgn-countdown__rail" viewBox="0 0 360 40" preserveAspectRatio="none" aria-hidden="true">
              <path className="sgn-draw" pathLength="1" d="M180 20 H352" />
              <path className="sgn-draw" pathLength="1" d="M180 20 H8" />
              <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M180 25 H330 M180 25 H30" />
              {[135, 225].map((x) => (
                <g key={x}>
                  <path className="sgn-draw sgn-draw--fine" pathLength="1" d={khatamPath(6, x, 22.5)} />
                  <circle className="sgn-fill-gold" cx={x} cy="22.5" r="1.6" />
                </g>
              ))}
              <circle className="sgn-fill-gold" cx="8" cy="20" r="2" />
              <circle className="sgn-fill-gold" cx="352" cy="20" r="2" />
            </svg>
            <div className="sgn-countdown__grid" role="timer" aria-live="off" aria-label={`${t.days} days, ${t.hours} hours, ${t.minutes} minutes to go`}>
              {units.map((u) => (
                <div key={u.key} className={`sgn-unit${u.live ? ' is-live' : ''}`}>
                  <Medallion
                    frac={u.live && u.value === 0 ? 0 : u.frac}
                    sweeping={u.live && u.value !== 0 && !ctx.reducedMotion}
                  >
                    <Digits value={pad2(u.value)} animate={u.live && !ctx.reducedMotion} />
                  </Medallion>
                  <span className="sgn-unit__label">{u.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  particles: [
    { sprite: 'gilt-mote', motion: 'float', count: 8, size: [8, 14], opacity: [0.3, 0.75], zone: 'upper', color: 'goldBright' },
    { sprite: 'olive-leaf', motion: 'fall', count: 5, size: [12, 18], opacity: [0.35, 0.65], zone: 'margins', color: 'sage' },
    { sprite: 'jasmine', motion: 'drift', count: 4, size: [10, 15], opacity: [0.6, 0.9], zone: 'lower', color: 'jasmine' },
  ],
}

export default plugin

/* Countdown — set on the sage wall above the draped marble archway (background slot). The timer sits
   in the open wall: four figures on a slim ivory band divided by gold hairlines; a gold-leaf bar under
   the seconds fills across each minute. Animation: the title focus-pulls in, the band opens from its
   centre, figures blur in one by one, changed digits soften in (no vertical travel). */

import { useEffect, useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useCountdown, pad2, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CountdownDivider from './Divider'
import './countdown.css'

function Figure({ value, animate }: { value: string; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    if (!animate || !ref.current) return
    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0.15, filter: 'blur(4px)', scale: 0.94 },
      { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.55, ease: EASE.out, clearProps: 'filter' },
    )
    return () => {
      tween.kill()
    }
  }, [value, animate])
  return (
    <span ref={ref} className="mw-unit__num">
      {value}
    </span>
  )
}

function formatLongDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      const st = { trigger: ref.current, start: 'top 70%', once: true }
      reveal('.mw-countdown__head > *', { trigger: ref.current, start: 'top 72%', stagger: 0.14 })
      drawOn('.mw-countdown__orn .mw-draw', { trigger: '.mw-countdown__orn', stagger: 0.1, duration: 1.3 })
      const tl = gsap.timeline({ defaults: { ease: EASE.out }, scrollTrigger: { ...st, trigger: '.mw-countdown__band' } })
      tl.from('.mw-countdown__band', { clipPath: 'inset(0 50% 0 50%)', duration: 1.2, ease: EASE.expo })
        .from('.mw-unit', { opacity: 0, filter: 'blur(8px)', scale: 0.92, duration: 0.9, stagger: 0.12, clearProps: 'filter' }, 0.35)
        .from('.mw-countdown__date', { opacity: 0, letterSpacing: '0.5em', duration: 1.2 }, 0.9)
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  const units = [
    { key: 'days', label: 'Days', value: t.days },
    { key: 'hours', label: 'Hours', value: t.hours },
    { key: 'mins', label: 'Minutes', value: t.minutes },
    { key: 'secs', label: 'Seconds', value: t.seconds },
  ]
  const secFrac = (t.seconds + 1) / 60

  return (
    <section ref={ref} className="mw-section mw-countdown" aria-label="Countdown">
      <div className="mw-countdown__glow" aria-hidden="true" />
      <div className="mw-section__inner">
        <div className="mw-countdown__head">
          <p className="mw-eyebrow">Save the date</p>
          <h2 className="mw-title">Until the Nikah</h2>
        </div>

        {/* a slender arch with a single crystal drop */}
        <svg className="mw-countdown__orn" width="120" height="34" viewBox="0 0 120 34" aria-hidden="true">
          <path className="mw-draw" pathLength="1" d="M10 32 V20 C10 12 34 5 60 2 C86 5 110 12 110 20 V32" />
          <path className="mw-draw mw-draw--fine" pathLength="1" d="M0 32 H120" />
          <path className="mw-draw mw-draw--fine" pathLength="1" d="M60 2 V14 M56 18 L60 14 L64 18 L60 27 Z" />
        </svg>

        {t.ended ? (
          <p className="mw-countdown__ended">The celebration has begun</p>
        ) : (
          <div className="mw-countdown__band" role="timer" aria-live="off">
            {units.map((u) => (
              <div key={u.key} className={`mw-unit mw-unit--${u.key}`}>
                <Figure value={u.key === 'days' ? String(u.value) : pad2(u.value)} animate={u.key === 'secs' && !ctx.reducedMotion} />
                <span className="mw-unit__label">{u.label}</span>
                {u.key === 'secs' ? (
                  <span className="mw-unit__bar" aria-hidden="true" style={{ transform: `scaleX(${t.seconds === 59 ? 1 : secFrac})` }} />
                ) : null}
              </div>
            ))}
          </div>
        )}
        <p className="mw-countdown__date">{formatLongDate(data.weddingDate)}</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  particles: [
    { sprite: 'crystal', motion: 'twinkle', count: 6, size: [8, 13], opacity: [0.3, 0.75], zone: 'upper', color: 'goldBright' },
    { sprite: 'mist', motion: 'drift', count: 3, size: [90, 150], opacity: [0.18, 0.32], zone: 'lower', color: 'pearl' },
    { sprite: 'mukaish', motion: 'twinkle', count: 4, size: [6, 10], opacity: [0.3, 0.7], zone: 'margins', color: 'lamp' },
  ],
  Divider: CountdownDivider,
}

export default plugin

/* Countdown — "In Shaa Allah". The painted nadumuttam (courtyard wall) at dusk is the whole room:
   text and four azhi-arch plaques sit in the clear lime-wash wall between the teak pillars
   (x 10–90%, y 17–74%). Animation: plaques light up one by one, a khatam rail draws on beneath,
   digits roll, the two hung lanterns swell slowly. Depth: the scene lags, the text runs slightly ahead. */

import { useEffect, useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, drawOn, useCountdown, pad2, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CountdownDivider from './Divider'
import sceneSrc from '../../assets/generated/countdown-nadumuttam-dusk.jpg'
import plaqueSrc from '../../assets/generated/countdown-azhi-plaque.webp'
import './countdown.css'

function Roll({ value, animate }: { value: string; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    if (!animate || !ref.current) return
    const tween = gsap.fromTo(ref.current, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: EASE.out })
    return () => {
      tween.kill()
    }
  }, [value, animate])
  return (
    <span className="kn-unit__num">
      <span ref={ref} style={{ display: 'block' }}>
        {value}
      </span>
    </span>
  )
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)
  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.kn-countdown__arabic, .kn-countdown__title, .kn-countdown__line', { trigger: ref.current, start: 'top 70%', stagger: 0.14 })
      gsap.from('.kn-unit', {
        opacity: 0, scale: 0.9, filter: 'brightness(0.6)', duration: 1.2, stagger: 0.18, ease: EASE.out,
        scrollTrigger: { trigger: '.kn-countdown__grid', start: 'top 85%', once: true },
      })
      drawOn('.kn-countdown__rail .kn-draw', { trigger: '.kn-countdown__rail', duration: 1.6, stagger: 0.1 })
      gsap.to('.kn-countdown__lamp--l', { opacity: 0.4, scale: 0.9, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.kn-countdown__lamp--r', { opacity: 0.45, scale: 0.92, duration: 4.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  const units = [
    { key: 'days', label: 'Days', value: t.days, frac: Math.min(t.days / 100, 1) },
    { key: 'hours', label: 'Hours', value: t.hours, frac: t.hours / 24 },
    { key: 'mins', label: 'Mins', value: t.minutes, frac: t.minutes / 60 },
    { key: 'secs', label: 'Secs', value: t.seconds, frac: t.seconds / 60, live: true },
  ]

  return (
    <section ref={ref} className="kn-section kn-countdown" aria-label="Countdown">
      <div className="kn-countdown__scene kn-depth" data-depth="0.1">
        <img className="kn-countdown__img" src={sceneSrc} alt="" width={720} height={1280} loading="lazy" decoding="async" />
        <span className="kn-countdown__lamp kn-countdown__lamp--l" />
        <span className="kn-countdown__lamp kn-countdown__lamp--r" />
      </div>
      <div className="kn-countdown__inner kn-depth" data-depth="-0.04">
        <p className="kn-countdown__arabic" dir="rtl" lang="ar">إن شاء الله</p>
        <h2 className="kn-countdown__title">Soon, In Shaa Allah</h2>
        <p className="kn-countdown__line">The lanterns are lit and the verandah is swept.</p>

        {t.ended ? (
          <p className="kn-countdown__ended">The celebration has begun</p>
        ) : (
          <div className="kn-countdown__grid" role="timer" aria-live="off">
            {units.map((u) => (
              <div key={u.key} className="kn-unit">
                <img className="kn-unit__plaque" src={plaqueSrc} alt="" width={260} height={410} loading="lazy" decoding="async" />
                <div className="kn-unit__body">
                  <Roll value={pad2(u.value)} animate={Boolean(u.live) && !ctx.reducedMotion} />
                  <span className="kn-unit__bead" aria-hidden="true">
                    <i style={{ transform: `scaleX(${u.frac})` }} />
                  </span>
                  <span className="kn-unit__label">{u.label}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <svg className="kn-countdown__rail" viewBox="0 0 220 24" width="220" height="24" aria-hidden="true">
          <path className="kn-draw" pathLength="1" d="M0 12 H84" />
          <path className="kn-draw" pathLength="1" d="M136 12 H220" />
          <path className="kn-draw" pathLength="1" d="M110 2 L116 9 L124 12 L116 15 L110 22 L104 15 L96 12 L104 9 Z" />
        </svg>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  particles: [
    { sprite: 'bud', motion: 'float', count: 4, size: [10, 16], opacity: [0.4, 0.75], zone: 'upper', color: 'mulla' },
    { sprite: 'glow', motion: 'rise', count: 7, size: [9, 15], opacity: [0.35, 0.7], zone: 'lower', color: 'lamp' },
  ],
  Divider: CountdownDivider,
}

export default plugin

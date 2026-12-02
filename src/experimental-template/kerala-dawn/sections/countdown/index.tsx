/* Countdown — pre-dawn stillness at the Ambala Kulam (temple pond).
   Copy and the four carved rosewood-and-brass vilakku plaques sit in the calm upper sky & mist band
   (9–48% Y), leaving the horizon glow, lit nilavilakku lamps on laterite steps, and floating pink
   thamara lotuses (52–100% Y) completely unobstructed. */

import { useEffect, useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useCountdown, pad2, useDepthParallax } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import kulamSrc from '../../assets/generated/countdown-kulam-predawn.jpg'
import plaqueSrc from '../../assets/generated/countdown-vilakku-plaque.webp'
import CountdownDivider from './Divider'
import './countdown.css'

function RollingValue({ value, reduced }: { value: string; reduced: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const mounted = useRef(false)

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    if (reduced || !ref.current) return
    gsap.fromTo(
      ref.current,
      { opacity: 0.35, scale: 0.92 },
      { opacity: 1, scale: 1, duration: 0.42, ease: 'power2.out' },
    )
  }, [value, reduced])

  return (
    <span className="kd-unit__num">
      <span ref={ref} style={{ display: 'inline-block' }}>{value}</span>
    </span>
  )
}

function formatMuhurthamLine(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const day = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
  return `${day} · ${time}`
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const freeze = ctx.options.freeze === true
  const t = useCountdown(data.weddingDate, !freeze)
  const bg = ctx.media?.src ?? kulamSrc
  const alt =
    ctx.media?.alt ??
    'A pre-dawn Kerala temple pond with floating pink thamara lotuses and lit brass nilavilakku lamps on laterite steps'

  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.to('.kd-countdown__lamp', {
        opacity: 0.88,
        scale: 1.14,
        duration: 2.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 1.1,
      })
      reveal('.kd-countdown__eyebrow, .kd-countdown__title, .kd-countdown__line', {
        trigger: ref.current,
        stagger: 0.12,
      })
      reveal('.kd-unit', { trigger: '.kd-countdown__grid', stagger: 0.09, duration: 0.95 })
      drawOn('.kd-countdown__rail .kd-draw', { trigger: '.kd-countdown__rail', duration: 1.45, stagger: 0.1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  const units = [
    { label: 'Days', value: String(t.days), progress: 1 - Math.min(1, t.days / 365) },
    { label: 'Hours', value: pad2(t.hours), progress: (24 - t.hours) / 24 },
    { label: 'Minutes', value: pad2(t.minutes), progress: (60 - t.minutes) / 60 },
    { label: 'Seconds', value: pad2(t.seconds), progress: (60 - t.seconds) / 60 },
  ]

  return (
    <section ref={ref} className="kd-section kd-countdown" aria-labelledby="kd-countdown-title">
      <div className="kd-countdown__scene kd-depth" data-depth="0.1">
        <img className="kd-countdown__img" src={bg} alt={alt} width="900" height="1600" loading="lazy" decoding="async" />
        <span className="kd-countdown__lamp kd-countdown__lamp--l" aria-hidden="true" />
        <span className="kd-countdown__lamp kd-countdown__lamp--r" aria-hidden="true" />
      </div>

      <div className="kd-countdown__inner">
        <p className="kd-malayalam kd-countdown__eyebrow" lang="ml">ശുഭ മുഹൂർത്തം</p>
        <h2 id="kd-countdown-title" className="kd-countdown__title">Until Dawn&rsquo;s Muhurtham</h2>
        <p className="kd-countdown__line">{formatMuhurthamLine(data.weddingDate)}</p>

        {t.ended ? (
          <p className="kd-countdown__ended">The auspicious morning has dawned</p>
        ) : (
          <div className="kd-countdown__grid" role="timer" aria-live="off">
            {units.map((u) => (
              <div key={u.label} className="kd-unit">
                <img className="kd-unit__plaque" src={plaqueSrc} alt="" width="320" height="646" loading="lazy" decoding="async" />
                <div className="kd-unit__body">
                  <RollingValue value={u.value} reduced={ctx.reducedMotion} />
                  <span className="kd-unit__bead" aria-hidden="true">
                    <i style={{ transform: `scaleX(${u.progress.toFixed(3)})` }} />
                  </span>
                  <span className="kd-unit__label">{u.label}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <svg className="kd-countdown__rail" width="228" height="20" viewBox="0 0 228 20" aria-hidden="true">
          <path className="kd-draw" pathLength="1" d="M8 10 H94" />
          <path className="kd-draw" pathLength="1" d="M104 10 L114 3 L124 10 L114 17 Z" />
          <circle cx="114" cy="10" r="2" className="kd-fill-gold" />
          <path className="kd-draw" pathLength="1" d="M134 10 H220" />
        </svg>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  media: 'self',
  particles: [
    { sprite: 'thamara', motion: 'drift', count: 6, size: [11, 17], opacity: [0.35, 0.72], zone: 'lower', color: 'lotus' },
    { sprite: 'deepam', motion: 'twinkle', count: 7, size: [9, 14], opacity: [0.3, 0.85], zone: 'lower', color: 'lamp' },
    { sprite: 'firefly', motion: 'float', count: 8, size: [8, 13], opacity: [0.22, 0.68], zone: 'upper', color: 'goldBright' },
  ],
  Divider: CountdownDivider,
}

export default plugin

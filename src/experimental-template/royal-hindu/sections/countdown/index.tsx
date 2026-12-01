/* Countdown — "Shubh Muhurat ki Pratiksha": a palace terrace above the sarovar at dusk. The painted
   scene is the room; copy and four carved jharokha plaques sit on the plain lime-wash wall between
   the pillars (x 12–88%, y 12–68% of the painting), above the parapet and the lamps.
   Under the timer a Saptapadi rail of seven lotuses draws on, one bloom per vow.
   Animation: plaques glow in one after another, digits change with a soft focus pull, rail draws. */

import { useEffect, useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, useCountdown, pad2, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CountdownDivider from './Divider'
import sceneSrc from '../../assets/generated/countdown-sarovar-dusk.jpg'
import plaqueSrc from '../../assets/generated/countdown-jharokha-plaque.webp'
import './countdown.css'

function Roll({ value, animate }: { value: string; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    if (!animate || !ref.current) return
    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0, scale: 0.82, filter: 'blur(4px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.5, ease: EASE.out, clearProps: 'filter' },
    )
    return () => {
      tween.kill()
    }
  }, [value, animate])
  return (
    <span className="rh-unit__num">
      <span ref={ref} style={{ display: 'block' }}>
        {value}
      </span>
    </span>
  )
}

const LOTUS_X = [22, 58, 94, 130, 166, 202, 238]

function SaptapadiRail() {
  return (
    <svg className="rh-countdown__rail" viewBox="0 0 260 34" width="260" height="34" aria-hidden="true">
      <path className="rh-draw rh-countdown__rail-line" pathLength="1" d="M0 26 H260" />
      {LOTUS_X.map((x) => (
        <path
          key={x}
          className="rh-draw rh-countdown__bloom"
          pathLength="1"
          d={`M${x} 24 C${x - 4} 18 ${x - 3} 10 ${x} 5 C${x + 3} 10 ${x + 4} 18 ${x} 24 M${x} 24 C${x - 6} 23 ${x - 11} 18 ${x - 12} 12 C${x - 7} 13 ${x - 2} 17 ${x} 24 M${x} 24 C${x + 6} 23 ${x + 11} 18 ${x + 12} 12 C${x + 7} 13 ${x + 2} 17 ${x} 24`}
        />
      ))}
    </svg>
  )
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)
  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.rh-countdown__title, .rh-countdown__line', { trigger: ref.current, start: 'top 65%', stagger: 0.14 })
      gsap.from('.rh-unit', {
        opacity: 0, scale: 0.86, filter: 'blur(6px) brightness(1.4)', duration: 1.1, stagger: 0.16, ease: EASE.out, clearProps: 'filter',
        scrollTrigger: { trigger: '.rh-countdown__grid', start: 'top 85%', once: true },
      })
      const rail = { trigger: '.rh-countdown__rail', start: 'top 92%', once: true }
      gsap.from('.rh-countdown__rail-line', { strokeDashoffset: 1, duration: 1.2, ease: EASE.inOut, scrollTrigger: rail })
      gsap.from('.rh-countdown__bloom', { strokeDashoffset: 1, duration: 0.8, stagger: 0.18, delay: 0.5, ease: EASE.inOut, scrollTrigger: rail })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  const units = [
    { key: 'days', label: 'Days', value: t.days },
    { key: 'hours', label: 'Hours', value: t.hours },
    { key: 'mins', label: 'Minutes', value: t.minutes },
    { key: 'secs', label: 'Seconds', value: t.seconds, live: true },
  ]

  return (
    <section ref={ref} className="rh-section rh-countdown" aria-label="Countdown">
      <img className="rh-countdown__scene rh-depth" data-depth="0.12" src={sceneSrc} alt="" width={1080} height={1920} loading="lazy" decoding="async" />
      <div className="rh-countdown__inner rh-depth" data-depth="-0.04">
        <h2 className="rh-countdown__title rh-deva" lang="hi">शुभ मुहूर्त की प्रतीक्षा</h2>
        <p className="rh-countdown__line">Awaiting the auspicious godhuli hour</p>

        {t.ended ? (
          <p className="rh-countdown__ended">The celebration has begun</p>
        ) : (
          <div className="rh-countdown__grid" role="timer" aria-live="off">
            {units.map((u) => (
              <div key={u.key} className="rh-unit">
                <img className="rh-unit__plaque" src={plaqueSrc} alt="" width={360} height={634} loading="lazy" decoding="async" />
                <div className="rh-unit__body">
                  <Roll value={u.key === 'days' && u.value > 99 ? String(u.value) : pad2(u.value)} animate={Boolean(u.live) && !ctx.reducedMotion} />
                  <span className="rh-unit__label">{u.label}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <SaptapadiRail />
        <p className="rh-countdown__vows">Seven steps · seven vows</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  particles: [
    { sprite: 'diya-mote', motion: 'rise', count: 8, size: [9, 15], opacity: [0.45, 0.85], zone: 'lower', color: 'lamp' },
    { sprite: 'akshat-spark', motion: 'twinkle', count: 6, size: [10, 16], opacity: [0.35, 0.7], zone: 'margins', color: 'goldBright' },
  ],
  Divider: CountdownDivider,
}

export default plugin

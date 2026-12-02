/* Countdown — a limestone orangery arch over a sage plaster wall, dressed with olive and gypsophila,
   a folded linen and a brass seal stamp resting on the sill. Inside the arch: In sha' Allah, the
   title, and four wax-sealed vellum plaques hung from a drawn olive rail.
   Animation: the text settles; the rail draws on and each plaque fades in from its leaf node;
   digits change with a soft ink-blur crossfade rather than a slot roll. */

import { useEffect, useRef } from 'react'
import { gsap, useGSAP, reveal, useCountdown, pad2, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CountdownDivider from './Divider'
import wall from '../../assets/generated/countdown-sage-plaster.jpg'
import plaque from '../../assets/generated/countdown-vellum-plaque.webp'
import './countdown.css'

const INSHALLAH = 'إِنْ شَاءَ ٱللَّٰهُ'

function Ink({ value, animate }: { value: string; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    if (!animate || !ref.current) return
    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0.15, filter: 'blur(3px)', scale: 0.92 },
      { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.6, ease: EASE.out, clearProps: 'filter' },
    )
    return () => {
      tween.kill()
    }
  }, [value, animate])
  return (
    <span ref={ref} className="bt-plaque__num">
      {value}
    </span>
  )
}

function formatLongDate(iso: string): string {
  const d = new Date(iso)
  const day = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const time = d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true })
  return `${day} · ${time}`
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      const st = { trigger: '.bt-countdown__content', start: 'top 78%', once: true }
      gsap.from('.bt-countdown__wall', { opacity: 0, scale: 1.04, duration: 1.8, ease: EASE.out, scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
      reveal('.bt-countdown__head > *', { trigger: '.bt-countdown__content', stagger: 0.14, start: 'top 78%' })
      gsap.from('.bt-countdown__rail .bt-draw', { strokeDashoffset: 1, duration: 1.6, ease: 'power2.inOut', stagger: 0.08, delay: 0.4, scrollTrigger: st })
      gsap.from('.bt-countdown__rail .bt-countdown__node', { opacity: 0, scale: 0.3, transformOrigin: '50% 50%', duration: 0.6, stagger: 0.12, delay: 0.9, scrollTrigger: st })
      gsap.from('.bt-plaque', { opacity: 0, filter: 'blur(6px)', scale: 0.9, transformOrigin: '50% 0%', duration: 1.1, stagger: 0.14, delay: 1, ease: EASE.out, clearProps: 'filter', scrollTrigger: st })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  const units = [
    { key: 'days', label: 'Days', value: t.days, live: false },
    { key: 'hours', label: 'Hours', value: t.hours, live: false },
    { key: 'mins', label: 'Minutes', value: t.minutes, live: false },
    { key: 'secs', label: 'Seconds', value: t.seconds, live: true },
  ]

  return (
    <section ref={ref} className="bt-section bt-countdown" aria-label="Countdown">
      <div className="bt-countdown__stage">
        <img className="bt-countdown__wall" src={wall} alt="" width={720} height={1280} loading="lazy" decoding="async" />

        <div className="bt-countdown__content">
          <div className="bt-countdown__head">
            <p className="bt-countdown__inshallah bt-arabic" lang="ar" dir="rtl">
              {INSHALLAH}
            </p>
            <p className="bt-eyebrow">Counting the days</p>
            <h2 className="bt-title bt-countdown__title">Until our Nikah</h2>
            <p className="bt-countdown__date">{formatLongDate(data.weddingDate)}</p>
          </div>

          {t.ended ? (
            <p className="bt-countdown__ended">Alhamdulillah, the day has come</p>
          ) : (
            <div className="bt-countdown__board">
              <svg className="bt-countdown__rail" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                <path className="bt-draw" pathLength="1" d="M2 12 C40 6 70 16 110 11 C150 6 190 16 230 11 C260 7 280 12 298 10" />
                <path className="bt-draw" pathLength="1" d="M20 10 C16 4 10 3 6 4 M280 11 C284 5 290 4 294 5" />
                {[37.5, 112.5, 187.5, 262.5].map((x) => (
                  <circle key={x} className="bt-countdown__node" cx={x} cy="11" r="2.4" />
                ))}
              </svg>
              <div className="bt-countdown__grid" role="timer" aria-live="off">
                {units.map((u) => (
                  <div key={u.key} className="bt-plaque">
                    <img className="bt-plaque__paper" src={plaque} alt="" width={220} height={348} loading="lazy" decoding="async" />
                    <span className="bt-plaque__face">
                      <Ink value={pad2(u.value)} animate={u.live && !ctx.reducedMotion} />
                      <span className="bt-plaque__label">{u.label}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  particles: [
    { sprite: 'pollen', motion: 'float', count: 8, size: [6, 12], opacity: [0.35, 0.7], zone: 'full', color: 'pollen' },
    { sprite: 'pressed-petal', motion: 'drift', count: 4, size: [12, 18], opacity: [0.45, 0.75], zone: 'margins', color: 'blush' },
  ],
  Divider: CountdownDivider,
}

export default plugin

import { useRef } from 'react'
import { gsap, useCountdown, useGSAP, pad2 } from '../../core'
import type { SectionProps } from '../../core'
import './countdown.css'

const units = [
  ['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Minutes'], ['seconds', 'Seconds'],
] as const

function Waterline() {
  return (
    <svg className="an-countdown__waterline" viewBox="0 0 300 22" aria-hidden="true">
      <path className="an-draw" pathLength="1" d="M5 12c20 0 25-5 43-5s26 9 45 9 28-9 48-9 27 8 46 8 23-8 43-8 35 6 65 4" />
      <path className="an-draw" pathLength="1" d="M68 18c19 3 31 0 44-5m43-8c10-1 22 1 29 4m41 4c13-1 26-1 34 1" />
    </svg>
  )
}

export default function Countdown({ data, ctx }: SectionProps) {
  const root = useRef<HTMLElement>(null)
  const remaining = useCountdown(data.weddingDate)
  useGSAP(() => {
    if (ctx.reducedMotion || !root.current) return
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: 'top 82%', once: true },
      defaults: { ease: 'power2.out' },
    })
    timeline.from('.an-countdown__heading', { opacity: 0, duration: 0.85 })
      .from('.an-countdown__unit', {
        opacity: 0, scale: 0.93, transformOrigin: '50% 70%', duration: 1, stagger: 0.12,
      }, 0.16)
      .from('.an-countdown__waterline .an-draw', {
        strokeDashoffset: 1, duration: 1.6, stagger: 0.2, ease: 'sine.inOut',
      }, 0.3)
  }, { scope: root, dependencies: [ctx.reducedMotion], revertOnUpdate: true })

  return (
    <section className="an-section an-countdown" ref={root} aria-labelledby="an-countdown-title">
      <div className="an-countdown__wall">
        <h2 className="an-title an-countdown__heading" id="an-countdown-title">Until our Nikah</h2>
        {remaining.ended ? (
          <p className="an-countdown__arrival">Our wedding day has arrived.</p>
        ) : (
          <div className="an-countdown__units" role="timer" aria-live="off" aria-label="Time remaining">
            {units.map(([key, label]) => (
              <div className="an-countdown__unit" key={key}>
                <span className="an-countdown__plaque">
                  <span className={remaining[key] >= 100 ? 'an-countdown__number is-long' : 'an-countdown__number'}>
                    {pad2(remaining[key])}
                  </span>
                </span>
                <span className="an-countdown__label">{label}</span>
              </div>
            ))}
          </div>
        )}
        <Waterline />
      </div>
    </section>
  )
}

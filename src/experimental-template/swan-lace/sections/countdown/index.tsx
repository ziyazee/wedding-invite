/* Countdown — four lace-edged cameo plaques hang from a string of pearls above a misty lake where two
   swans glide. The seconds plaque has a live ripple; its oval progress arc sweeps with each tick.
   Animation: the pearl string draws left to right, each plaque's thread lengthens and the cameo
   focus-pulls in, the lake drifts slowly with the scroll, digits roll when they change. */

import { useEffect, useRef } from 'react'
import { gsap, useGSAP, reveal, useCountdown, pad2, lacePath, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CountdownDivider from './Divider'
import lake from '../../assets/generated/countdown-lake.jpg'
import './countdown.css'

/** The lace edge of every cameo: 24 scallops on an oval. */
const LACE = lacePath(40, 50, 35, 45, 24)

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
    <span className="sw-unit__num">
      <span ref={ref} style={{ display: 'block' }}>
        {value}
      </span>
    </span>
  )
}

function formatLong(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sw-countdown .sw-eyebrow, .sw-countdown .sw-title, .sw-countdown__date', {
        trigger: ref.current,
        start: 'top 72%',
        stagger: 0.14,
      })
      gsap.from('.sw-countdown__string', {
        scaleX: 0,
        transformOrigin: '0% 50%',
        duration: 1.8,
        ease: EASE.inOut,
        scrollTrigger: { trigger: '.sw-countdown__units', start: 'top 86%', once: true },
      })
      gsap.from('.sw-unit__thread', {
        scaleY: 0,
        transformOrigin: '50% 0%',
        duration: 0.8,
        stagger: 0.16,
        delay: 0.6,
        ease: EASE.out,
        scrollTrigger: { trigger: '.sw-countdown__units', start: 'top 86%', once: true },
      })
      reveal('.sw-unit__cameo', { trigger: '.sw-countdown__units', stagger: 0.16, duration: 1.1, from: { delay: 0.9 } })
      reveal('.sw-unit__label', { trigger: '.sw-countdown__units', stagger: 0.16, duration: 0.9, from: { delay: 1.3 } })
      // the lake drifts a touch against the scroll
      gsap.fromTo(
        '.sw-countdown__lake',
        { yPercent: -2.5 },
        { yPercent: 2.5, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 } },
      )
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
    <section ref={ref} className="sw-section sw-countdown" aria-label="Countdown">
      <img className="sw-countdown__lake" src={lake} alt="" loading="lazy" decoding="async" />
      <div className="sw-section__inner">
        <p className="sw-eyebrow">Save the date</p>
        <h2 className="sw-title">Until we say I do</h2>
        <p className="sw-countdown__date">{formatLong(data.weddingDate)}</p>

        {t.ended ? (
          <p className="sw-countdown__ended">The celebration has begun</p>
        ) : (
          <div className="sw-countdown__units">
            <span className="sw-countdown__string" aria-hidden="true" />
            <div className="sw-countdown__grid" role="timer" aria-live="off">
              {units.map((u) => (
                <div key={u.key} className="sw-unit">
                  <span className="sw-unit__thread" aria-hidden="true" />
                  <div className={`sw-unit__cameo${u.live ? ' is-live' : ''}`}>
                    <svg viewBox="0 0 80 100" aria-hidden="true">
                      <path className="sw-unit__lace" d={LACE} />
                      <ellipse className="sw-unit__beads" cx="40" cy="50" rx="30" ry="40" />
                      <ellipse className="sw-unit__track" cx="40" cy="50" rx="25.5" ry="35.5" />
                      <path
                        className={`sw-unit__bar${u.live && u.value !== 0 && !ctx.reducedMotion ? ' is-sweeping' : ''}`}
                        d="M40 14.5 A25.5 35.5 0 0 1 40 85.5 A25.5 35.5 0 0 1 40 14.5"
                        pathLength="1"
                        style={{ strokeDashoffset: u.live && u.value === 0 ? 1 : 1 - u.frac }}
                      />
                    </svg>
                    <Roll value={pad2(u.value)} animate={u.live && !ctx.reducedMotion} />
                  </div>
                  <span className="sw-unit__label">{u.label}</span>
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
    { sprite: 'ripple', motion: 'twinkle', count: 4, size: [34, 54], opacity: [0.18, 0.55], zone: 'lower', color: 'mist' },
    { sprite: 'feather', motion: 'float', count: 3, size: [12, 18], opacity: [0.45, 0.8], zone: 'full', color: 'pearl' },
  ],
  Divider: CountdownDivider,
}

export default plugin

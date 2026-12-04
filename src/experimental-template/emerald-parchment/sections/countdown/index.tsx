/* Countdown — "The night harbour". Kochi met Islam by sea: an uru rides at anchor below a tiered
   Malabar mosque roof and a thin crescent, and the time left hangs over the water on four brass
   8-point star plaques strung from a lantern chain. Shared countdown logic, own markup.
   Animation: the chain draws itself across the sky, each plaque turns a quarter of its star as it
   lands, the seconds plaque turns its inner star one step per tick, digits change by a soft focus swap. */

import { useEffect, useRef } from 'react'
import { gsap, useGSAP, reveal, useCountdown, pad2, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CountdownDivider from './Divider'
import sceneSrc from '../../assets/generated/countdown-harbour-night.jpg'
import './countdown.css'

/** 8-point star from two squares, as a path, in a 100x100 box. */
function octagram(r: number): string {
  const inner = (r * Math.cos(Math.PI / 4)) / Math.cos(Math.PI / 8)
  const pts: string[] = []
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 8
    const rad = i % 2 === 0 ? r : inner
    pts.push(`${(50 + rad * Math.cos(a)).toFixed(2)} ${(50 + rad * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join(' L')} Z`
}
const OUTER = octagram(48)
const INNER = octagram(41)
const CORE = octagram(24)

function Digits({ value, animate }: { value: string; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    if (!animate || !ref.current) return
    const tween = gsap.fromTo(ref.current, { opacity: 0.2, scale: 0.86, filter: 'blur(3px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.45, ease: EASE.out, clearProps: 'filter' })
    return () => {
      tween.kill()
    }
  }, [value, animate])
  return <span ref={ref} className="ep-plaque__num">{value}</span>
}

function Plaque({ value, label, live, reducedMotion }: { value: number; label: string; live: boolean; reducedMotion: boolean }) {
  const coreRef = useRef<SVGPathElement>(null)
  useEffect(() => {
    if (!live || reducedMotion || !coreRef.current) return
    const tween = gsap.to(coreRef.current, { rotate: '+=45', duration: 0.6, ease: EASE.inOut, svgOrigin: '50 50' })
    return () => {
      tween.kill()
    }
  }, [value, live, reducedMotion])
  return (
    <div className={`ep-unit${live ? ' is-live' : ''}`}>
      <div className="ep-plaque">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient id={`ep-plq-${label}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F2D9A2" />
              <stop offset="0.45" stopColor="#C9A06A" />
              <stop offset="1" stopColor="#5E431F" />
            </linearGradient>
            <radialGradient id={`ep-plf-${label}`} cx="0.38" cy="0.32" r="0.8">
              <stop offset="0" stopColor="#245C43" />
              <stop offset="1" stopColor="#081710" />
            </radialGradient>
          </defs>
          <path d={OUTER} fill={`url(#ep-plf-${label})`} stroke={`url(#ep-plq-${label})`} strokeWidth="3" strokeLinejoin="round" />
          <path d={INNER} fill="none" stroke="#C9A06A" strokeOpacity="0.55" strokeWidth="0.8" strokeDasharray="1.6 2" />
          <path ref={coreRef} className="ep-plaque__core" d={CORE} fill="none" stroke="#E4C48C" strokeOpacity="0.22" strokeWidth="1" />
        </svg>
        <Digits value={pad2(value)} animate={live && !reducedMotion} />
      </div>
      <span className="ep-unit__label">{label}</span>
    </div>
  )
}

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.ep-countdown__scene', { opacity: 0, scale: 1.05, duration: 2.2, ease: 'power2.out', scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } })
      reveal('.ep-countdown__head > *', { trigger: '.ep-countdown__head', stagger: 0.14 })
      gsap.from('.ep-countdown__rail .ep-draw', { strokeDashoffset: 1, duration: 1.6, stagger: 0.08, ease: EASE.inOut, scrollTrigger: { trigger: '.ep-countdown__rail', start: 'top 86%', once: true } })
      gsap.from('.ep-plaque', { opacity: 0, scale: 0.7, rotate: -45, duration: 1.2, stagger: 0.14, delay: 0.6, ease: EASE.expo, scrollTrigger: { trigger: '.ep-countdown__grid', start: 'top 88%', once: true } })
      reveal('.ep-unit__label', { trigger: '.ep-countdown__grid', stagger: 0.1, delay: 1 })
      reveal('.ep-countdown__date > *', { trigger: '.ep-countdown__date', stagger: 0.15 })
      // The anchored lantern on the uru breathes.
      gsap.fromTo('.ep-countdown__mastlight', { opacity: 0.5, scale: 0.9 }, { opacity: 1, scale: 1.12, duration: 1.7, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  const units = [
    { label: 'Days', value: t.days, live: false },
    { label: 'Hours', value: t.hours, live: false },
    { label: 'Minutes', value: t.minutes, live: false },
    { label: 'Seconds', value: t.seconds, live: true },
  ]

  return (
    <section ref={ref} className="ep-section ep-countdown" aria-label="Countdown">
      <div className="ep-countdown__scenewrap" aria-hidden="true">
        <img className="ep-countdown__scene" src={sceneSrc} alt="" width={720} height={1280} loading="lazy" decoding="async" />
        <span className="ep-countdown__mastlight" />
      </div>

      <div className="ep-section__inner">
        <div className="ep-countdown__head">
          <p className="ep-eyebrow">Until the Nikah</p>
          <h2 className="ep-title">The night draws near</h2>
        </div>

        {t.ended ? (
          <p className="ep-countdown__ended">The Nikah has begun. Alhamdulillah.</p>
        ) : (
          <>
            <svg className="ep-countdown__rail" viewBox="0 0 320 40" aria-hidden="true">
              <path className="ep-draw" pathLength="1" d="M0 4 Q160 32 320 4" />
              <path className="ep-draw ep-countdown__links" pathLength="1" d="M0 6.5 Q160 34.5 320 6.5" />
              <path className="ep-draw" pathLength="1" d="M40 9.25 V40 M120 15.25 V40 M200 15.25 V40 M280 9.25 V40" />
              {[40, 120, 200, 280].map((x) => (
                <circle key={x} className="ep-fill-gold" cx={x} cy={x === 40 || x === 280 ? 9.25 : 15.25} r="2.2" />
              ))}
              <circle className="ep-fill-gold" cx="0" cy="4" r="2.6" />
              <circle className="ep-fill-gold" cx="320" cy="4" r="2.6" />
            </svg>
            <div className="ep-countdown__grid" role="timer" aria-live="off">
              {units.map((u) => (
                <Plaque key={u.label} value={u.value} label={u.label} live={u.live} reducedMotion={ctx.reducedMotion} />
              ))}
            </div>
          </>
        )}

        <div className="ep-countdown__date">
          <p className="ep-countdown__long">{formatLong(data.weddingDate)}</p>
          <p className="ep-countdown__insha">
            <span className="ep-arabic" lang="ar" dir="rtl">إِنْ شَاءَ ٱللَّٰهُ</span>
            <span className="ep-countdown__insha-en">in shā’ Allāh</span>
          </p>
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  particles: [
    { sprite: 'star', motion: 'twinkle', count: 10, size: [5, 11], opacity: [0.15, 0.75], zone: 'upper', color: 'textSoft' },
    { sprite: 'glint', motion: 'drift', count: 6, size: [16, 30], opacity: [0.2, 0.6], zone: 'lower', color: 'lamp' },
  ],
  Divider: CountdownDivider,
}

export default plugin

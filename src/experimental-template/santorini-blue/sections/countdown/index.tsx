/* Countdown — four hand-painted Aegean tiles (days, hours, minutes, seconds) over a brushed wave rail,
   then a whitewashed month card with the wedding day sealed in cobalt, then the stair-and-door painting
   rising out of the paper below. Options: scene (image url for the painting).
   Animation: tiles glaze in one after another, the wave rail draws itself, the calendar days settle in
   row by row and the seal stamps; changed digits come into focus. */

import { useEffect, useMemo, useRef } from 'react'
import { gsap, useGSAP, reveal, useCountdown, pad2, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { getGoogleCalendarUrl } from '../celebrations/links'
import CountdownDivider from './Divider'
import './countdown.css'

function Digit({ value, animate }: { value: string; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    if (!animate || !ref.current) return
    const tween = gsap.fromTo(
      ref.current,
      { opacity: 0.15, filter: 'blur(5px)', scale: 0.86 },
      { opacity: 1, filter: 'blur(0px)', scale: 1, duration: 0.55, ease: EASE.out, clearProps: 'filter' },
    )
    return () => {
      tween.kill()
    }
  }, [value, animate])
  return (
    <span ref={ref} className="sb-tile__num">
      {value}
    </span>
  )
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

/** Leading blanks + the days of the wedding month. */
function useMonth(iso: string) {
  return useMemo(() => {
    const d = new Date(iso)
    const year = d.getFullYear()
    const month = d.getMonth()
    const first = new Date(year, month, 1).getDay()
    const count = new Date(year, month + 1, 0).getDate()
    const cells: (number | null)[] = [...Array<null>(first).fill(null)]
    for (let i = 1; i <= count; i++) cells.push(i)
    return {
      day: d.getDate(),
      label: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }),
      cells,
    }
  }, [iso])
}

function TileCorners() {
  return (
    <svg className="sb-tile__corners" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M11 4 A7 7 0 0 1 4 11 M69 4 A7 7 0 0 0 76 11 M76 69 A7 7 0 0 0 69 76 M4 69 A7 7 0 0 1 11 76" />
      <path d="M40 2.5 L42.5 5 L40 7.5 L37.5 5 Z M40 72.5 L42.5 75 L40 77.5 L37.5 75 Z" className="sb-tile__gem" />
    </svg>
  )
}

function Countdown({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const t = useCountdown(data.weddingDate)
  const month = useMonth(data.weddingDate)
  const scene = ctx.options.scene as string | undefined
  const { couple } = data

  const calendarUrl = useMemo(() => {
    const d = new Date(data.weddingDate)
    const p = (n: number) => String(n).padStart(2, '0')
    const wedding = data.celebrations.find((e) => /wedding|ceremony|phera|nikah/i.test(e.title))
    return getGoogleCalendarUrl(
      {
        id: 'wedding',
        title: `The wedding of ${couple.groomName} & ${couple.brideName}`,
        date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`,
        time: '',
        startsAt: data.weddingDate,
        venue: wedding?.venue ?? '',
        address: wedding?.address ?? '',
      },
    )
  }, [data.weddingDate, data.celebrations, couple.groomName, couple.brideName])

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sb-countdown__head > *', { trigger: '.sb-countdown__head', stagger: 0.12 })
      gsap.from('.sb-tile', {
        opacity: 0,
        scale: 0.82,
        rotate: (i: number) => (i % 2 ? 4 : -4),
        filter: 'blur(6px)',
        duration: 1,
        stagger: 0.14,
        ease: 'back.out(1.5)',
        clearProps: 'filter,transform',
        scrollTrigger: { trigger: '.sb-countdown__tiles', start: 'top 84%', once: true },
      })
      gsap.from('.sb-countdown__rail .sb-draw', {
        strokeDashoffset: 1,
        duration: 1.8,
        stagger: 0.2,
        ease: EASE.inOut,
        scrollTrigger: { trigger: '.sb-countdown__rail', start: 'top 90%', once: true },
      })
      const calTl = gsap.timeline({
        defaults: { ease: EASE.out },
        scrollTrigger: { trigger: '.sb-cal', start: 'top 80%', once: true },
      })
      calTl
        .from('.sb-cal', { opacity: 0, scale: 0.95, filter: 'blur(8px)', duration: 1, clearProps: 'filter,transform' }, 0)
        .from('.sb-cal__day', { opacity: 0, duration: 0.5, stagger: { each: 0.012, from: 'start' } }, 0.3)
        .from('.sb-cal__seal', { opacity: 0, scale: 2.2, rotate: -20, duration: 0.7, ease: 'back.out(2)' }, 0.9)
        .from('.sb-countdown__add', { opacity: 0, duration: 0.8 }, 1.2)
      if (scene) {
        gsap.from('.sb-countdown__scene img', {
          scale: 1.08,
          opacity: 0,
          duration: 1.8,
          ease: EASE.out,
          scrollTrigger: { trigger: '.sb-countdown__scene', start: 'top 85%', once: true },
        })
      }
    },
    { scope: ref, dependencies: [ctx.reducedMotion, scene] },
  )

  const units = [
    { key: 'days', label: 'Days', value: t.days, live: false },
    { key: 'hours', label: 'Hours', value: t.hours, live: false },
    { key: 'mins', label: 'Minutes', value: t.minutes, live: true },
    { key: 'secs', label: 'Seconds', value: t.seconds, live: true },
  ]

  return (
    <section ref={ref} className="sb-section sb-countdown" aria-label="Countdown">
      <div className="sb-section__inner">
        <div className="sb-countdown__head">
          <p className="sb-eyebrow">Counting the days</p>
          <h2 className="sb-title">
            Until we say <span className="sb-script sb-countdown__ido">I do</span>
          </h2>
        </div>

        {t.ended ? (
          <p className="sb-countdown__ended">The celebration has begun</p>
        ) : (
          <div className="sb-countdown__tiles" role="timer" aria-live="off">
            {units.map((u) => (
              <div key={u.key} className={`sb-tile sb-tile--${u.key}`}>
                <TileCorners />
                <Digit value={u.key === 'days' ? String(u.value) : pad2(u.value)} animate={u.live && !ctx.reducedMotion} />
                <span className="sb-tile__label">{u.label}</span>
              </div>
            ))}
          </div>
        )}

        <svg className="sb-countdown__rail" width="300" height="22" viewBox="0 0 300 22" aria-hidden="true">
          <path className="sb-draw" pathLength="1" d="M4 11 C16 4 28 4 40 11 S 64 18 76 11 S 100 4 112 11 S 128 16 136 12" />
          <path className="sb-draw" pathLength="1" d="M296 11 C284 4 272 4 260 11 S 236 18 224 11 S 200 4 188 11 S 172 16 164 12" />
          <path className="sb-draw" pathLength="1" d="M150 4 L157 11 L150 18 L143 11 Z" />
        </svg>

        <div className="sb-cal">
          <p className="sb-cal__month">{month.label}</p>
          <div className="sb-cal__grid" role="grid" aria-label={`Calendar for ${month.label}`}>
            {WEEKDAYS.map((w, i) => (
              <span key={`w${i}`} className="sb-cal__wd" aria-hidden="true">
                {w}
              </span>
            ))}
            {month.cells.map((n, i) =>
              n === null ? (
                <span key={`b${i}`} className="sb-cal__blank" />
              ) : (
                <span key={n} className={`sb-cal__day${n === month.day ? ' is-wedding' : ''}`}>
                  {n === month.day ? (
                    <span className="sb-cal__seal" aria-label={`${n}, the wedding day`}>
                      <svg viewBox="0 0 40 40" aria-hidden="true">
                        <path d="M20 37 C9 29 3 21 3 13.5 C3 7.5 7.6 3.5 12.6 3.5 C16 3.5 18.6 5.4 20 8 C21.4 5.4 24 3.5 27.4 3.5 C32.4 3.5 37 7.5 37 13.5 C37 21 31 29 20 37Z" />
                      </svg>
                      <b>{n}</b>
                    </span>
                  ) : (
                    n
                  )}
                </span>
              ),
            )}
          </div>
        </div>

        <a className="sb-countdown__add" href={calendarUrl} target="_blank" rel="noreferrer">
          Add to calendar
        </a>
      </div>

      {scene ? (
        <div className="sb-countdown__scene" aria-hidden="true">
          <img src={scene} alt="" width={720} height={1280} loading="lazy" decoding="async" />
        </div>
      ) : null}
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'countdown',
  Component: Countdown,
  particles: [
    { sprite: 'tile-star', motion: 'float', count: 5, size: [12, 18], opacity: [0.2, 0.4], zone: 'margins', color: 'goldBright' },
    { sprite: 'bract', motion: 'fall', count: 5, size: [10, 16], opacity: [0.45, 0.75], zone: 'lower', color: 'dawn' },
  ],
  Divider: CountdownDivider,
}

export default plugin

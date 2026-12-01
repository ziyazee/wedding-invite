/* Celebrations — a rose-and-peony garland heads the section; each event is a marble card with an
   arch-topped date plaque, a small modern-royal motif (rose, interlocked rings, silk ribbon,
   chandelier), map and calendar actions, and a rose corner. A fine gold thread links the cards.
   Animation: the garland opens from its centre, the thread draws with the scroll, each card's plaque
   settles, its motif draws on, its text focus-pulls in and its corner blooms. Supports 1–N events. */

import { useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap, useGSAP, reveal, formatDayMonth, formatEventDate, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import CelebrationsDivider from './Divider'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import garlandSrc from '../../assets/generated/event-rose-garland.webp'
import cornerSrc from '../../assets/generated/event-gulab-corner.webp'
import './celebrations.css'

const Icon = {
  pin: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15 C3 10 3 7 3 6 a5 5 0 0 1 10 0 c0 1 0 4 -5 9Z" /><circle cx="8" cy="6" r="1.6" /></svg>,
  cal: <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" /><path d="M2 7 H14 M5 1.5 V4.5 M11 1.5 V4.5" /></svg>,
  down: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" /></svg>,
}

/* Motifs are drawn on a 48×28 box with .mw-draw strokes. */
const MOTIFS: Record<string, ReactNode> = {
  rose: (
    <>
      <path className="mw-draw" pathLength="1" d="M24 6 C30 6 32 12 28 15 C25 17 21 15 22 12 C23 10 26 10 26 12" />
      <path className="mw-draw" pathLength="1" d="M24 6 C17 6 15 13 19 17 C22 20 28 20 31 17 C34 14 33 9 29 7" />
      <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 20 V27 M24 24 C20 22 16 23 14 26 C18 27 22 26 24 24 M24 23 C28 21 32 22 34 25 C30 26 26 25 24 23" />
    </>
  ),
  rings: (
    <>
      <circle className="mw-draw" pathLength="1" cx="19" cy="16" r="8.5" />
      <circle className="mw-draw" pathLength="1" cx="29" cy="16" r="8.5" />
      <path className="mw-draw mw-draw--fine" pathLength="1" d="M29 7.5 L31.5 4.5 L29 2 L26.5 4.5 Z" />
    </>
  ),
  ribbon: (
    <>
      <path className="mw-draw" pathLength="1" d="M24 12 C18 4 8 6 10 12 C12 17 20 14 24 12 C28 14 36 17 38 12 C40 6 30 4 24 12Z" />
      <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 12 C22 17 18 22 14 26 M24 12 C26 17 30 22 34 26" />
      <circle className="mw-fill-gold" cx="24" cy="12" r="1.8" />
    </>
  ),
  chandelier: (
    <>
      <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 0 V7" />
      <path className="mw-draw" pathLength="1" d="M8 10 C10 17 18 18 24 18 C30 18 38 17 40 10 M14 12 C16 15 20 15 24 15 C28 15 32 15 34 12" />
      <path className="mw-draw mw-draw--fine" pathLength="1" d="M8 10 V6 M40 10 V6 M24 7 V4 M14 12 V8 M34 12 V8" />
      <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 18 V21 M21.5 23 L24 21 L26.5 23 L24 27.5 Z" />
    </>
  ),
  pearl: (
    <>
      <path className="mw-draw" pathLength="1" d="M6 8 C16 18 32 18 42 8" />
      <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 14 V18" />
      <ellipse className="mw-divider__pearl" cx="24" cy="22" rx="3" ry="4" />
    </>
  ),
}
const MOTIF_BY_ID: Record<string, keyof typeof MOTIFS> = {
  mehendi: 'rose',
  nikah: 'rings',
  rukhsati: 'ribbon',
  walima: 'chandelier',
}
const FALLBACK: (keyof typeof MOTIFS)[] = ['pearl', 'rose', 'rings', 'chandelier']

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="mw-actions">
      <a className="mw-pill" href={maps.google} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Map
      </a>
      <a className="mw-pill" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Apple Maps
      </a>
      <a className="mw-pill" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {Icon.cal} Calendar
      </a>
      <button type="button" className="mw-pill" onClick={() => downloadIcs(event, hosts)}>
        {Icon.down} .ics
      </button>
    </div>
  )
}

function EventPanel({ event, index, hosts }: { event: CelebrationEvent; index: number; hosts: string }) {
  const { day, month } = formatDayMonth(event.date)
  const motif = MOTIF_BY_ID[event.id] ?? FALLBACK[index % FALLBACK.length]
  return (
    <article className="mw-occasion mw-panel" data-event-id={event.id}>
      <div className="mw-occasion__plaque" aria-hidden="true">
        <span className="mw-occasion__day">{day}</span>
        <span className="mw-occasion__month">{month}</span>
      </div>
      <img className="mw-occasion__corner" src={cornerSrc} alt="" aria-hidden="true" loading="lazy" />
      <div className="mw-occasion__body">
        <svg className="mw-occasion__motif" width="48" height="28" viewBox="0 0 48 28" aria-hidden="true">
          {MOTIFS[motif]}
        </svg>
        <h3 className="mw-occasion__title">{event.title}</h3>
        <p className="mw-occasion__when">
          {formatEventDate(event.date)}
          <span className="mw-occasion__sep" aria-hidden="true"> · </span>
          <span className="mw-occasion__time">{event.time}</span>
        </p>
        <p className="mw-occasion__venue">{event.venue}</p>
        <p className="mw-occasion__address">{event.address}</p>
        {event.description ? <p className="mw-occasion__desc">{event.description}</p> : null}
        <Actions event={event} hosts={hosts} />
      </div>
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = `${data.couple.groomName} & ${data.couple.brideName}`

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.mw-celebrations__garland', {
        clipPath: 'inset(0 50% 0 50%)',
        opacity: 0,
        duration: 1.6,
        ease: EASE.expo,
        scrollTrigger: { trigger: '.mw-celebrations__garland', start: 'top 88%', once: true },
      })
      reveal('.mw-celebrations__head > *', { trigger: '.mw-celebrations__head', stagger: 0.12 })

      gsap.from('.mw-celebrations__thread', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.mw-celebrations__list', start: 'top 70%', end: 'bottom 75%', scrub: 0.8 },
      })

      gsap.utils.toArray<HTMLElement>('.mw-occasion').forEach((card) => {
        const tl = gsap.timeline({ defaults: { ease: EASE.out }, scrollTrigger: { trigger: card, start: 'top 84%', once: true } })
        tl.from(card, { opacity: 0, scale: 0.97, filter: 'blur(6px)', duration: 1, clearProps: 'filter' })
          .from(card.querySelector('.mw-occasion__plaque'), { opacity: 0, scale: 0.7, duration: 0.9, ease: EASE.expo }, 0.15)
          .from(card.querySelectorAll('.mw-occasion__motif .mw-draw'), { strokeDashoffset: 1, duration: 1.2, stagger: 0.12, ease: 'power2.inOut' }, 0.3)
          .from(card.querySelectorAll('.mw-occasion__body > :not(svg)'), {
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.8,
            stagger: 0.07,
            clearProps: 'filter',
          }, 0.4)
          .from(card.querySelector('.mw-occasion__corner'), { opacity: 0, scale: 0.6, transformOrigin: '100% 100%', duration: 1.1 }, 0.6)
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length] },
  )

  return (
    <section ref={ref} className="mw-section mw-celebrations" aria-label="Celebrations">
      <img className="mw-celebrations__garland" src={garlandSrc} alt="" aria-hidden="true" width={760} height={217} loading="lazy" />
      <div className="mw-celebrations__head">
        <p className="mw-eyebrow">The celebrations</p>
        <h2 className="mw-title">Join us for every moment</h2>
      </div>
      <div className="mw-celebrations__list">
        <span className="mw-celebrations__thread" aria-hidden="true" />
        {data.celebrations.map((event, i) => (
          <EventPanel key={event.id} event={event} index={i} hosts={hosts} />
        ))}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'celebrations',
  Component: Celebrations,
  particles: [
    { sprite: 'gulab', motion: 'fall', count: 6, size: [12, 20], opacity: [0.4, 0.75], zone: 'margins', color: 'dawn' },
    { sprite: 'mukaish', motion: 'twinkle', count: 6, size: [7, 12], opacity: [0.25, 0.7], zone: 'margins', color: 'goldBright' },
    { sprite: 'pearl', motion: 'float', count: 3, size: [6, 9], opacity: [0.4, 0.75], zone: 'margins', color: 'pearl' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

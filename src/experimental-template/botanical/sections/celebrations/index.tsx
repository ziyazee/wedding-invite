/* Celebrations — "The Conservatory Gathering". Each event is a numbered specimen folio designed around
   universal botanical stationery assets (celebration-olive-toran, date-wax-medallion, and mirrored
   celebration-botanical-corner ornaments — replacing event-specific motif-mehndi, motif-nikah, and
   motif-walima still lifes so every celebration looks cohesive regardless of event type).
   Works for any number and kind of events; a dress palette closes the section.
   Animation: an olive stem grows between folios with the scroll; each garland opens from its bow,
   the botanical ornament draws on, the medallion presses in like a seal, and corners bloom into focus. */

import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { gsap, useGSAP, reveal, formatDayMonth, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import CelebrationsDivider from './Divider'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import toran from '../../assets/generated/celebration-olive-toran.webp'
import corner from '../../assets/generated/celebration-botanical-corner.webp'
import medallion from '../../assets/generated/date-wax-medallion.webp'
import './celebrations.css'

const Icon = {
  pin: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15 C3.5 10 3 7.5 3 6 a5 5 0 0 1 10 0 c0 1.5 -0.5 4 -5 9Z" /><circle cx="8" cy="6" r="1.7" /></svg>,
  cal: <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" /><path d="M2 6.5 H14 M5 1.5 V4.5 M11 1.5 V4.5" /></svg>,
  down: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" /></svg>,
}

function FolioOrnament() {
  return (
    <svg className="bt-folio__ornament" viewBox="0 0 168 22" aria-hidden="true">
      <path className="bt-draw" pathLength="1" d="M10 11 C34 9 54 13 76 11" />
      <path className="bt-draw" pathLength="1" d="M158 11 C134 9 114 13 92 11" />
      <g className="bt-folio__ornament-leaves">
        <path d="M36 10.5 C31 5 25 4 21 5.5 C24 9.5 30 11 36 10.5Z" />
        <path d="M52 11.5 C47 17 41 18 37 16.5 C40 12.5 46 11 52 11.5Z" />
        <path d="M68 11 C64 6 59 5 55 6.2 C58 9.8 63 11.2 68 11Z" />
        <path d="M132 10.5 C137 5 143 4 147 5.5 C144 9.5 138 11 132 10.5Z" />
        <path d="M116 11.5 C121 17 127 18 131 16.5 C128 12.5 122 11 116 11.5Z" />
        <path d="M100 11 C104 6 109 5 113 6.2 C110 9.8 105 11.2 100 11Z" />
      </g>
      <g className="bt-divider__florets">
        <circle cx="20" cy="11" r="1.9" />
        <circle cx="148" cy="11" r="1.9" />
        <circle cx="76" cy="7.5" r="1.5" />
        <circle cx="92" cy="7.5" r="1.5" />
      </g>
      <path className="bt-fill-gold" d="M84 6.8 L87.4 11 L84 15.2 L80.6 11Z" />
      <circle className="bt-fill-gold" cx="9" cy="11" r="1.3" />
      <circle className="bt-fill-gold" cx="159" cy="11" r="1.3" />
    </svg>
  )
}

const ROMAN: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]
function toRoman(n: number): string {
  let out = ''
  for (const [v, s] of ROMAN) while (n >= v) { out += s; n -= v }
  return out
}

function localDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const weekdayLong = (date: string) => localDate(date).toLocaleDateString('en-GB', { weekday: 'long' })
const yearOf = (date: string) => String(localDate(date).getFullYear())

function ScheduleBand({ eventId, date, time }: { eventId: string; date: string; time: string }) {
  const { day, month } = formatDayMonth(date)
  return (
    <div className="bt-folio__schedule">
      <div className="bt-folio__meta">
        <span className="bt-folio__meta-label">Day</span>
        <span className="bt-folio__meta-val"><CatalogText field={`event-${eventId}.day`} label="Celebration day">{weekdayLong(date)}</CatalogText></span>
      </div>

      <div className="bt-medallion" aria-hidden="true">
        <img src={medallion} alt="" width={240} height={250} loading="lazy" decoding="async" />
        <span className="bt-medallion__face">
          <span className="bt-medallion__month">{month}</span>
          <span className="bt-medallion__day">{day}</span>
          <span className="bt-medallion__year">{yearOf(date)}</span>
        </span>
      </div>

      {time ? (
        <div className="bt-folio__meta">
          <span className="bt-folio__meta-label">Time</span>
          <span className="bt-folio__meta-val"><CatalogText field={`event-${eventId}.time`} label="Celebration time">{time}</CatalogText></span>
        </div>
      ) : <div className="bt-folio__meta" aria-hidden="true" />}
    </div>
  )
}

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="bt-actions">
      <a className="bt-pill" href={maps.google} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Google Maps
      </a>
      <a className="bt-pill" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Apple Maps
      </a>
      <a className="bt-pill" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {Icon.cal} Calendar
      </a>
      <button type="button" className="bt-pill" onClick={() => downloadIcs(event, hosts)}>
        {Icon.down} Save .ics
      </button>
    </div>
  )
}

function Folio({ event, index, hosts }: { event: CelebrationEvent; index: number; hosts: string }) {
  const sectionId = useCatalogSection(`event-${event.id}`)
  const field = (name: string) => `event-${event.id}.${name}`
  return (
    <article className="bt-folio" data-event-id={event.id} {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img className="bt-folio__toran" src={toran} alt="" width={760} height={163} loading="lazy" decoding="async" />
      <div className="bt-folio__paper">
        <img className="bt-folio__corner bt-folio__corner--l" src={corner} alt="" loading="lazy" decoding="async" />
        <img className="bt-folio__corner bt-folio__corner--r" src={corner} alt="" loading="lazy" decoding="async" />
        <div className="bt-folio__body">
          <p className="bt-folio__plate">Celebration {toRoman(index + 1)}</p>
          <h3 className="bt-folio__title"><CatalogText field={field('title')} label="Celebration name">{event.title}</CatalogText></h3>
          <FolioOrnament />
          <ScheduleBand eventId={event.id} date={event.date} time={event.time} />
          <div className="bt-folio__place">
            <p className="bt-folio__venue"><CatalogText field={field('venue')} label="Celebration venue">{event.venue}</CatalogText></p>
            {event.address ? <p className="bt-folio__address"><CatalogText field={field('address')} label="Celebration address">{event.address}</CatalogText></p> : null}
          </div>
          {event.description ? <p className="bt-folio__desc"><CatalogText field={field('description')} label="Celebration note">{event.description}</CatalogText></p> : null}
          <Actions event={event} hosts={hosts} />
        </div>
      </div>
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = data.brideFirst
    ? `${data.couple.brideName} & ${data.couple.groomName}`
    : `${data.couple.groomName} & ${data.couple.brideName}`
  const palette = (data.dressPalette ?? []).slice(0, 4)
  const sectionId = useCatalogSection('celebrations')
  const notesSection = useCatalogSection('celebrations-notes')

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.bt-celebrations__head > *', { trigger: '.bt-celebrations__head', stagger: 0.12 })

      gsap.utils.toArray<HTMLElement>('.bt-celebrations__stem').forEach((stem) => {
        gsap.from(stem, { scaleY: 0, ease: 'none', scrollTrigger: { trigger: stem, start: 'top 85%', end: 'bottom 60%', scrub: 0.6 } })
      })

      gsap.utils.toArray<HTMLElement>('.bt-folio').forEach((card) => {
        const st = { trigger: card, start: 'top 82%', once: true }
        gsap.from(card.querySelector('.bt-folio__paper'), { opacity: 0, scale: 0.97, duration: 1.1, ease: EASE.out, scrollTrigger: st })
        gsap.from(card.querySelector('.bt-folio__toran'), {
          clipPath: 'inset(0 50% 0 50%)',
          opacity: 0,
          duration: 1.6,
          delay: 0.15,
          ease: EASE.expo,
          clearProps: 'clipPath',
          scrollTrigger: st,
        })
        gsap.from(card.querySelector('.bt-medallion'), { opacity: 0, scale: 1.22, duration: 0.9, delay: 0.45, ease: 'back.out(1.6)', scrollTrigger: st })
        gsap.from(card.querySelectorAll('.bt-folio__meta'), {
          opacity: 0,
          filter: 'blur(5px)',
          duration: 0.85,
          delay: 0.52,
          stagger: 0.1,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.bt-folio__corner'), {
          opacity: 0,
          filter: 'blur(8px)',
          duration: 1.4,
          delay: 0.5,
          stagger: 0.15,
          clearProps: 'filter',
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.bt-folio__body > :not(.bt-folio__schedule)'), {
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.9,
          stagger: 0.07,
          delay: 0.35,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
        const ornamentPaths = card.querySelectorAll('.bt-folio__ornament .bt-draw')
        if (ornamentPaths.length) {
          gsap.from(ornamentPaths, { strokeDashoffset: 1, duration: 1.2, delay: 0.55, ease: 'power2.inOut', scrollTrigger: st })
        }
      })

      if (document.querySelector('.bt-dress')) {
        reveal('.bt-dress > p', { trigger: '.bt-dress', stagger: 0.1 })
        gsap.from('.bt-dress__swatch', { opacity: 0, scale: 0.6, duration: 0.8, stagger: 0.1, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.bt-dress', start: 'top 85%', once: true } })
      }
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length, palette.length] },
  )

  return (
    <section ref={ref} className="bt-section bt-celebrations" aria-label="Celebrations" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="bt-celebrations__head">
        <p className="bt-eyebrow">The celebrations</p>
        <h2 className="bt-title">Join us in the garden</h2>
        <p className="bt-lede">Among olive, roses and gypsophila, in the light of the orangery.</p>
      </div>

      <div className="bt-folios">
        {data.celebrations.map((event, i) => (
          <div key={event.id} className="bt-folios__item">
            {i > 0 ? <span className="bt-celebrations__stem" aria-hidden="true" /> : null}
            <Folio event={event} index={i} hosts={hosts} />
          </div>
        ))}
      </div>

      {palette.length ? (
        <div className="bt-dress">
          <p className="bt-eyebrow">Dress code</p>
          <p className="bt-dress__line">In the colours of the garden</p>
          <ul className="bt-dress__swatches" aria-hidden="true">
            {palette.map((c) => (
              <li key={c} className="bt-dress__swatch" style={{ '--swatch': c } as CSSProperties} />
            ))}
          </ul>
        </div>
      ) : null}
      {data.notes?.length ? (
        <div className="bt-celebrations__notes" {...(notesSection ? { 'data-invite-section': notesSection } : {})}>
          {data.notes.map((note) => (
            <div key={note.id} className="bt-dress">
              <p className="bt-eyebrow">{note.label}</p>
              <p className="bt-dress__line"><CatalogText field={`celebrations.${note.id}`} label={note.label}>{note.text}</CatalogText></p>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'celebrations',
  Component: Celebrations,
  particles: [
    { sprite: 'gypsophila', motion: 'fall', count: 5, size: [12, 18], opacity: [0.6, 0.9], zone: 'margins', color: 'petal' },
    { sprite: 'olive-leaf', motion: 'drift', count: 4, size: [10, 15], opacity: [0.4, 0.7], zone: 'margins', color: 'sage' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

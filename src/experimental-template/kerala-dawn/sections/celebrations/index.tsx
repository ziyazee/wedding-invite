/* Celebrations — morning awakening in the kathirmandapam pandal.
   Crowned by the mulla & kanikkonna toran; each flexible kasavu-bordered slip carries its own
   Kerala Hindu ritual still-life, ashtadala lotus date medallion, thamara lotus corners, and
   full map + calendar links. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, formatEventDate, formatDayMonth, useDepthParallax } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import toranSrc from '../../assets/generated/celebration-mulla-toran.webp'
import thamaraCornerSrc from '../../assets/generated/celebration-thamara-corner.webp'
import datePlaqueSrc from '../../assets/generated/date-kasavu-plaque.webp'
import nischayamSrc from '../../assets/generated/motif-nischayam.webp'
import mylanchiSrc from '../../assets/generated/motif-mylanchi.webp'
import vivahamSrc from '../../assets/generated/motif-vivaham.webp'
import sadhyaSrc from '../../assets/generated/motif-sadhya.webp'
import CelebrationsDivider from './Divider'
import './celebrations.css'

interface MotifMeta {
  src: string
  w: number
  h: number
}

const MOTIFS: Array<{ match: RegExp; motif: MotifMeta }> = [
  { match: /nischay|betroth|kurippu|engag/i, motif: { src: nischayamSrc, w: 400, h: 318 } },
  { match: /mylanchi|mehendi|henna|thiruvathira|haldi|manjal|sangeet/i, motif: { src: mylanchiSrc, w: 400, h: 154 } },
  { match: /sadhya|feast|recept|lunch|dinner|virunnu/i, motif: { src: sadhyaSrc, w: 400, h: 245 } },
  { match: /vivaham|muhurth|thali|wedd|ceremon/i, motif: { src: vivahamSrc, w: 400, h: 286 } },
]

const DEFAULT_MOTIF: MotifMeta = { src: vivahamSrc, w: 400, h: 286 }

function pickMotif(event: CelebrationEvent): MotifMeta {
  const key = `${event.id} ${event.title}`
  return MOTIFS.find((m) => m.match.test(key))?.motif ?? DEFAULT_MOTIF
}

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 22s7-7.2 7-13a7 7 0 1 0-14 0c0 5.8 7 13 7 13Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="1" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
)

function EventActions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  const gcal = getGoogleCalendarUrl(event, hosts)
  return (
    <div className="kd-actions">
      <a className="kd-pill" href={maps.google} target="_blank" rel="noopener noreferrer">
        <PinIcon /> Google Maps
      </a>
      <a className="kd-pill" href={maps.apple} target="_blank" rel="noopener noreferrer">
        <PinIcon /> Apple Maps
      </a>
      <a className="kd-pill" href={gcal} target="_blank" rel="noopener noreferrer">
        <CalendarIcon /> Calendar
      </a>
      <button type="button" className="kd-pill" onClick={() => downloadIcs(event, hosts)}>
        <CalendarIcon /> .ics
      </button>
    </div>
  )
}

function EventSlip({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const { day, month } = formatDayMonth(event.date)
  const motif = pickMotif(event)
  const sectionId = useCatalogSection(`event-${event.id}`)
  const field = (name: string) => `event-${event.id}.${name}`
  return (
    <article className="kd-slip" data-event-id={event.id} {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="kd-slip__still kd-depth" data-depth="-0.035" aria-hidden="true">
        <img className="kd-slip__motif" src={motif.src} alt="" width={motif.w} height={motif.h} loading="lazy" decoding="async" />
      </div>

      <header className="kd-slip__head">
        <div className="kd-slip__plaque" aria-hidden="true">
          <img src={datePlaqueSrc} alt="" width="320" height="320" loading="lazy" decoding="async" />
          <span className="kd-slip__day">{day}</span>
          <span className="kd-slip__month">{month}</span>
        </div>
        <h3 className="kd-slip__title"><CatalogText field={field('title')} label="Celebration name">{event.title}</CatalogText></h3>
        <p className="kd-slip__when"><CatalogText field={field('date')} label="Celebration date">{formatEventDate(event.date)}</CatalogText></p>
        {event.time ? <p className="kd-slip__time"><CatalogText field={field('time')} label="Celebration time">{event.time}</CatalogText></p> : null}
      </header>

      <p className="kd-slip__venue"><CatalogText field={field('venue')} label="Celebration venue">{event.venue}</CatalogText></p>
      {event.address ? <p className="kd-slip__address"><CatalogText field={field('address')} label="Celebration address">{event.address}</CatalogText></p> : null}
      {event.description ? <p className="kd-slip__desc"><CatalogText field={field('description')} label="Celebration note">{event.description}</CatalogText></p> : null}

      <EventActions event={event} hosts={hosts} />

      <img className="kd-slip__corner kd-slip__corner--l" src={thamaraCornerSrc} alt="" width="380" height="496" loading="lazy" decoding="async" />
      <img className="kd-slip__corner kd-slip__corner--r" src={thamaraCornerSrc} alt="" width="380" height="496" loading="lazy" decoding="async" />
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = `${data.couple.groomName} & ${data.couple.brideName}`
  const sectionId = useCatalogSection('celebrations')

  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion || !ref.current) return
      reveal('.kd-celebrations__toranwrap', { trigger: ref.current, start: 'top 90%', duration: 1.15 })
      /* Only the overhead floral toran breathes gently — never the readable cards! */
      gsap.fromTo(
        '.kd-celebrations__toran',
        { rotation: -0.55 },
        { rotation: 0.55, transformOrigin: '50% 0%', duration: 4.4, ease: 'sine.inOut', yoyo: true, repeat: -1 },
      )
      reveal('.kd-celebrations__head > *', { trigger: '.kd-celebrations__head', stagger: 0.12 })
      ref.current.querySelectorAll('.kd-slip').forEach((card) => {
        reveal(card, { trigger: card, start: 'top 86%', duration: 1.05 })
      })
      ref.current.querySelectorAll('.kd-celebrations__rule').forEach((rule) => {
        drawOn(rule.querySelectorAll('.kd-draw'), { trigger: rule, duration: 1.2, stagger: 0.08 })
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length] },
  )

  if (!data.celebrations.length) return null

  return (
    <section ref={ref} className="kd-section kd-celebrations" aria-labelledby="kd-celebrations-title" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="kd-celebrations__toranwrap kd-depth" data-depth="-0.03" aria-hidden="true">
        <img className="kd-celebrations__toran" src={toranSrc} alt="" width="960" height="392" loading="lazy" decoding="async" />
      </div>

      <div className="kd-section__inner kd-celebrations__head">
        <p className="kd-malayalam kd-celebrations__eyebrow" lang="ml">മംഗള കർമ്മങ്ങൾ</p>
        <h2 id="kd-celebrations-title" className="kd-title">The Celebrations</h2>
        <p className="kd-celebrations__sub">Sacred gatherings from lamp-lit dusk to golden morning</p>
      </div>

      <div className="kd-slips">
        {data.celebrations.map((event, i) => (
          <div key={event.id} className="kd-slips__item">
            <EventSlip event={event} hosts={hosts} />
            {i < data.celebrations.length - 1 ? (
              <svg className="kd-celebrations__rule" width="164" height="22" viewBox="0 0 164 22" aria-hidden="true">
                <path className="kd-draw" pathLength="1" d="M6 11 H64" />
                <path className="kd-draw" pathLength="1" d="M82 3 L89 11 L82 19 L75 11 Z" />
                <circle cx="82" cy="11" r="1.8" className="kd-fill-gold" />
                <path className="kd-draw" pathLength="1" d="M100 11 H158" />
              </svg>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'celebrations',
  Component: Celebrations,
  particles: [
    { sprite: 'kanikkonna', motion: 'fall', count: 8, size: [12, 18], opacity: [0.42, 0.85], zone: 'margins', color: 'goldBright' },
    { sprite: 'thulasi', motion: 'fall', count: 6, size: [13, 19], opacity: [0.35, 0.72], zone: 'margins', color: 'emeraldLight' },
    { sprite: 'mulla', motion: 'drift', count: 5, size: [10, 15], opacity: [0.4, 0.8], zone: 'upper', color: 'ivory' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

/* Celebrations — a bougainvillea garland swagged under the heading, then one whitewashed card per event
   strung on a cobalt spine with ceramic beads between them. Each card has painted tile corners, an
   event-type motif (sunset, paisley, rings under a dome, crescent and stars), a split date plaque and
   the map / calendar actions. The list is fully dynamic.
   Animation: garland blooms out from its bow, the spine draws with scroll, each card glazes in, its
   corners grow from the card edge and the motif draws itself on. */

import { useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap, useGSAP, reveal, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import CelebrationsDivider from './Divider'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import garlandArt from '../../assets/generated/event-bougainvillea-garland.webp'
import cornerArt from '../../assets/generated/event-olive-corner.webp'
import './celebrations.css'

const Icon = {
  pin: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15 C3 10 3 7 3 6 a5 5 0 0 1 10 0 c0 1 0 4 -5 9Z" /><circle cx="8" cy="6" r="1.6" /></svg>,
  cal: <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" /><path d="M2 7 H14 M5 1.5 V4.5 M11 1.5 V4.5" /></svg>,
  down: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" /></svg>,
}

/* ── Event-type motifs, matched on the title ── */
const MOTIFS: { test: RegExp; art: ReactNode }[] = [
  {
    test: /welcome|sundowner|cocktail|arrival|haldi/i,
    art: (
      <>
        <path className="sb-draw" pathLength="1" d="M18 34 C18 24 25 17 34 17 C43 17 50 24 50 34" />
        <path className="sb-draw" pathLength="1" d="M34 10 V6 M20 15 L17 12 M48 15 L51 12 M12 26 H8 M56 26 H60" />
        <path className="sb-draw" pathLength="1" d="M6 38 C14 34 20 42 28 38 S 42 34 50 38 S 60 42 62 38 M14 46 C22 42 30 50 38 46 S 50 42 56 46" />
      </>
    ),
  },
  {
    test: /mehendi|mehndi|sangeet|music|dance|garba/i,
    art: (
      <>
        <path className="sb-draw" pathLength="1" d="M34 46 C20 46 14 34 20 24 C26 14 42 14 44 26 C46 34 38 38 33 34 C29 31 31 25 36 26" />
        <path className="sb-draw" pathLength="1" d="M34 46 C44 46 52 40 54 30 M22 22 C16 16 18 8 26 6" />
        <circle className="sb-motif__dot" cx="27" cy="31" r="1.4" />
        <circle className="sb-motif__dot" cx="40" cy="20" r="1.4" />
        <circle className="sb-motif__dot" cx="48" cy="38" r="1.4" />
      </>
    ),
  },
  {
    test: /wedding|ceremony|phera|vivaah|nikah|vows/i,
    art: (
      <>
        <path className="sb-draw" pathLength="1" d="M14 46 V24 C14 13 23 6 34 6 C45 6 54 13 54 24 V46" />
        <path className="sb-draw" pathLength="1" d="M8 46 H60" />
        <path className="sb-draw" pathLength="1" d="M27 32 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M41 32 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0" />
      </>
    ),
  },
  {
    test: /reception|party|dinner|gala|starlit|night/i,
    art: (
      <>
        <path className="sb-draw" pathLength="1" d="M40 8 C30 10 24 19 26 29 C28 38 37 43 46 41 C38 38 34 30 35 22 C36 15 38 11 40 8Z" />
        <path className="sb-draw" pathLength="1" d="M14 16 L15.5 20 L19.5 21.5 L15.5 23 L14 27 L12.5 23 L8.5 21.5 L12.5 20 Z M54 22 L55 25 L58 26 L55 27 L54 30 L53 27 L50 26 L53 25 Z" />
        <path className="sb-draw" pathLength="1" d="M8 48 C18 44 26 50 34 47 S 50 44 60 48" />
      </>
    ),
  },
]

const FALLBACK_MOTIF = (
  <>
    <path className="sb-draw" pathLength="1" d="M34 8 C38 16 38 24 34 30 C30 24 30 16 34 8Z M34 50 C30 42 30 34 34 28 C38 34 38 42 34 50Z" />
    <path className="sb-draw" pathLength="1" d="M10 29 C18 25 26 25 32 29 C26 33 18 33 10 29Z M58 29 C50 33 42 33 36 29 C42 25 50 25 58 29Z" />
  </>
)

function Motif({ title }: { title: string }) {
  const art = MOTIFS.find((m) => m.test.test(title))?.art ?? FALLBACK_MOTIF
  return (
    <svg className="sb-event__motif" width="68" height="54" viewBox="0 0 68 54" aria-hidden="true">
      {art}
    </svg>
  )
}

function parseDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

function DatePlaque({ date }: { date: string }) {
  const d = parseDate(date)
  return (
    <p className="sb-event__plaque" aria-label={d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}>
      <span className="sb-event__plaque-side" aria-hidden="true">
        {d.toLocaleDateString('en-GB', { weekday: 'short' })}
      </span>
      <span className="sb-event__plaque-day" aria-hidden="true">
        {d.getDate()}
      </span>
      <span className="sb-event__plaque-side" aria-hidden="true">
        {d.toLocaleDateString('en-GB', { month: 'short' })}
        <small>{d.getFullYear()}</small>
      </span>
    </p>
  )
}

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="sb-actions">
      <a className="sb-pill sb-pill--solid" href={maps.google} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Map
      </a>
      <a className="sb-pill" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Apple Maps
      </a>
      <a className="sb-pill" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {Icon.cal} Calendar
      </a>
      <button type="button" className="sb-pill" onClick={() => downloadIcs(event, hosts)}>
        {Icon.down} .ics
      </button>
    </div>
  )
}

function EventTile({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const sectionId = useCatalogSection(`event-${event.id}`)
  const field = (name: string) => `event-${event.id}.${name}`
  return (
    <article className="sb-event" data-event-id={event.id} {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img className="sb-event__corner sb-event__corner--bl" src={cornerArt} alt="" width={280} height={292} loading="lazy" decoding="async" />
      <img className="sb-event__corner sb-event__corner--tr" src={cornerArt} alt="" width={280} height={292} loading="lazy" decoding="async" />
      <Motif title={event.title} />
      <h3 className="sb-event__title"><CatalogText field={field('title')} label="Celebration name">{event.title}</CatalogText></h3>
      <DatePlaque date={event.date} />
      {event.time ? <p className="sb-event__time"><CatalogText field={field('time')} label="Celebration time">{event.time}</CatalogText></p> : null}
      <p className="sb-event__venue"><CatalogText field={field('venue')} label="Celebration venue">{event.venue}</CatalogText></p>
      {event.address ? <p className="sb-event__address"><CatalogText field={field('address')} label="Celebration address">{event.address}</CatalogText></p> : null}
      {event.description ? <p className="sb-event__desc"><CatalogText field={field('description')} label="Celebration note">{event.description}</CatalogText></p> : null}
      <Actions event={event} hosts={hosts} />
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = data.brideFirst
    ? `${data.couple.brideName} & ${data.couple.groomName}`
    : `${data.couple.groomName} & ${data.couple.brideName}`
  const sectionId = useCatalogSection('celebrations')
  const notesSection = useCatalogSection('celebrations-notes')

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sb-celebrations__head > *', { trigger: '.sb-celebrations__head', stagger: 0.12 })
      gsap.from('.sb-celebrations__garland', {
        opacity: 0,
        scaleX: 0.3,
        scaleY: 0.7,
        transformOrigin: '50% 40%',
        duration: 1.5,
        ease: EASE.expo,
        scrollTrigger: { trigger: '.sb-celebrations__garland', start: 'top 88%', once: true },
      })

      gsap.from('.sb-spine__line', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: '.sb-spine', start: 'top 70%', end: 'bottom 75%', scrub: 0.8 },
      })
      gsap.utils.toArray<HTMLElement>('.sb-spine__bead').forEach((bead) => {
        gsap.from(bead, {
          opacity: 0,
          scale: 0.3,
          rotate: -90,
          duration: 0.8,
          ease: 'back.out(2)',
          scrollTrigger: { trigger: bead, start: 'top 80%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('.sb-event').forEach((card) => {
        const tl = gsap.timeline({
          defaults: { ease: EASE.out },
          scrollTrigger: { trigger: card, start: 'top 82%', once: true },
        })
        tl.from(card, { opacity: 0, scale: 0.95, filter: 'blur(8px)', duration: 1, clearProps: 'filter,transform' }, 0)
          .from(card.querySelectorAll('.sb-event__corner'), { opacity: 0, scale: 0.5, duration: 1.1, stagger: 0.12, ease: EASE.expo }, 0.25)
          .from(card.querySelectorAll('.sb-event__motif .sb-draw'), { strokeDashoffset: 1, duration: 1.3, stagger: 0.12, ease: EASE.inOut }, 0.3)
          .from(card.querySelectorAll('.sb-event__title, .sb-event__plaque, .sb-event__time, .sb-event__venue, .sb-event__address, .sb-event__desc, .sb-actions'), {
            opacity: 0,
            filter: 'blur(5px)',
            duration: 0.8,
            stagger: 0.07,
            clearProps: 'filter',
          }, 0.45)
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length] },
  )

  return (
    <section ref={ref} className="sb-section sb-celebrations" aria-label="Celebrations" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="sb-celebrations__head">
        <p className="sb-eyebrow">The celebrations</p>
        <h2 className="sb-title">
          Join us on <span className="sb-script sb-celebrations__accent">the island</span>
        </h2>
      </div>
      <img className="sb-celebrations__garland" src={garlandArt} alt="" width={680} height={264} loading="lazy" decoding="async" />

      <div className="sb-spine">
        <span className="sb-spine__line" aria-hidden="true" />
        {data.celebrations.map((event, i) => (
          <div key={event.id} className="sb-spine__item">
            {i > 0 ? (
              <span className="sb-spine__bead" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="11" />
                  <path d="M12 3.5 C13.4 7 13.4 9.4 12 11 C10.6 9.4 10.6 7 12 3.5Z M12 20.5 C10.6 17 10.6 14.6 12 13 C13.4 14.6 13.4 17 12 20.5Z M3.5 12 C7 10.6 9.4 10.6 11 12 C9.4 13.4 7 13.4 3.5 12Z M20.5 12 C17 13.4 14.6 13.4 13 12 C14.6 10.6 17 10.6 20.5 12Z" />
                </svg>
              </span>
            ) : null}
            <EventTile event={event} hosts={hosts} />
          </div>
        ))}
      </div>
      {data.notes?.length ? (
        <div className="sb-celebrations__notes" {...(notesSection ? { 'data-invite-section': notesSection } : {})}>
          {data.notes.map((note) => (
            <p key={note.id} className="sb-celebrations__note">
              <span className="sb-eyebrow">{note.label}</span>
              <span className="sb-body"><CatalogText field={`celebrations.${note.id}`} label={note.label}>{note.text}</CatalogText></span>
            </p>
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
    { sprite: 'sea-glint', motion: 'twinkle', count: 7, size: [10, 18], opacity: [0.3, 0.7], zone: 'margins', color: 'goldBright' },
    { sprite: 'bract', motion: 'fall', count: 6, size: [11, 18], opacity: [0.4, 0.7], zone: 'full', color: 'ember' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

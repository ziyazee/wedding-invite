/* Celebrations — "Mangalik Karyakram": each ceremony is its own pavilion. A bandhanwar of mango
   leaves, marigolds and bells hangs across the top edge of every card, kamal sprays sit in the
   bottom corners, an ashtadala plaque carries the date, and a painted still life is matched to
   the ceremony by keyword. Cards grow with their content, so any number of events and long venues
   fit. Map and calendar actions come from ./links.
   Animation: the bandhanwar unfurls, the plaque blooms open, the motif comes into focus. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, formatDayMonth, formatEventDate, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import CelebrationsDivider from './Divider'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import toranSrc from '../../assets/generated/celebration-bandhanwar-toran.webp'
import cornerSrc from '../../assets/generated/celebration-kamal-corner.webp'
import plaqueSrc from '../../assets/generated/date-ashtadala-plaque.webp'
import tilakSrc from '../../assets/generated/motif-tilak.webp'
import haldiSrc from '../../assets/generated/motif-haldi.webp'
import sangeetSrc from '../../assets/generated/motif-sangeet.webp'
import vivahSrc from '../../assets/generated/motif-vivah.webp'
import ashirwadSrc from '../../assets/generated/motif-ashirwad.webp'
import './celebrations.css'

interface Motif {
  src: string
  width: number
  height: number
}

const MOTIFS: Array<[RegExp, Motif]> = [
  [/ganesh|puja|pooja|tilak|roka|sagai|lagan/, { src: tilakSrc, width: 520, height: 444 }],
  [/haldi|mehendi|mehndi|ubtan|tel/, { src: haldiSrc, width: 520, height: 334 }],
  [/sangeet|sandhya|garba|music|cocktail/, { src: sangeetSrc, width: 520, height: 322 }],
  [/vivah|baraat|varmala|jaimala|phera|muhurat|wedding/, { src: vivahSrc, width: 520, height: 348 }],
  [/ashirwad|reception|preetibhoj|dinner|blessing/, { src: ashirwadSrc, width: 520, height: 456 }],
]

/** Pick the painted still life by words in the id or title; anything else gets the kalash and tilak thaal. */
function motifFor(event: CelebrationEvent): Motif {
  const key = `${event.id} ${event.title}`.toLowerCase()
  return MOTIFS.find(([re]) => re.test(key))?.[1] ?? MOTIFS[0][1]
}

const Icon = {
  pin: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15 C3 10 3 7 3 6 a5 5 0 0 1 10 0 c0 1 0 4 -5 9Z" /><circle cx="8" cy="6" r="1.6" /></svg>,
  cal: <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" /><path d="M2 7 H14 M5 1.5 V4.5 M11 1.5 V4.5" /></svg>,
  down: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" /></svg>,
}

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="rh-actions">
      <a className="rh-pill" href={maps.google} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Map
      </a>
      <a className="rh-pill" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Apple Maps
      </a>
      <a className="rh-pill" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {Icon.cal} Calendar
      </a>
      <button type="button" className="rh-pill" onClick={() => downloadIcs(event, hosts)}>
        {Icon.down} .ics
      </button>
    </div>
  )
}

function Pavilion({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const { day, month } = formatDayMonth(event.date)
  const motif = motifFor(event)
  const sectionId = useCatalogSection(`event-${event.id}`)
  const field = (name: string) => `event-${event.id}.${name}`
  return (
    <article className="rh-pavilion" data-event-id={event.id} {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img className="rh-pavilion__toran" src={toranSrc} alt="" width={1000} height={314} loading="lazy" decoding="async" />
      <img className="rh-pavilion__corner rh-pavilion__corner--l" src={cornerSrc} alt="" width={300} height={374} loading="lazy" decoding="async" />
      <img className="rh-pavilion__corner rh-pavilion__corner--r" src={cornerSrc} alt="" width={300} height={374} loading="lazy" decoding="async" />
      <div className="rh-pavilion__plaque">
        <img src={plaqueSrc} alt="" width={300} height={300} loading="lazy" decoding="async" />
        <span className="rh-pavilion__day">{day}</span>
        <span className="rh-pavilion__month">{month}</span>
      </div>
      <h3 className="rh-pavilion__title"><CatalogText field={field('title')} label="Celebration name">{event.title}</CatalogText></h3>
      <p className="rh-pavilion__when"><CatalogText field={field('date')} label="Celebration date">{formatEventDate(event.date)}</CatalogText></p>
      {event.time ? <p className="rh-pavilion__time"><CatalogText field={field('time')} label="Celebration time">{event.time}</CatalogText></p> : null}
      <img className="rh-pavilion__motif" src={motif.src} alt="" width={motif.width} height={motif.height} loading="lazy" decoding="async" />
      <p className="rh-pavilion__venue"><CatalogText field={field('venue')} label="Celebration venue">{event.venue}</CatalogText></p>
      {event.address ? <p className="rh-pavilion__address"><CatalogText field={field('address')} label="Celebration address">{event.address}</CatalogText></p> : null}
      {event.description ? <p className="rh-pavilion__desc"><CatalogText field={field('description')} label="Celebration note">{event.description}</CatalogText></p> : null}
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
      reveal('.rh-celebrations__head > *', { trigger: '.rh-celebrations__head', stagger: 0.14 })

      gsap.utils.toArray<HTMLElement>('.rh-pavilion').forEach((card) => {
        const st = { trigger: card, start: 'top 84%', once: true }
        gsap.from(card, { opacity: 0, scale: 0.97, duration: 1.1, ease: EASE.expo, clearProps: 'scale', scrollTrigger: st })
        gsap.fromTo(card.querySelector('.rh-pavilion__toran'), { clipPath: 'inset(0% 50% 0% 50%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, delay: 0.1, ease: EASE.expo, clearProps: 'clipPath', scrollTrigger: st })
        gsap.from(card.querySelector('.rh-pavilion__plaque'), { scale: 0.5, rotate: -45, opacity: 0, duration: 1.2, delay: 0.35, ease: 'back.out(1.5)', scrollTrigger: st })
        gsap.from(card.querySelector('.rh-pavilion__motif'), { opacity: 0, scale: 0.88, filter: 'blur(10px)', duration: 1.2, delay: 0.5, ease: EASE.out, clearProps: 'filter', scrollTrigger: st })
        gsap.from(card.querySelectorAll('.rh-pavilion__corner'), { opacity: 0, filter: 'blur(8px)', duration: 1, delay: 0.7, stagger: 0.1, ease: EASE.out, clearProps: 'filter', scrollTrigger: st })
        gsap.from(card.querySelectorAll('.rh-pavilion__title, .rh-pavilion__when, .rh-pavilion__time, .rh-pavilion__venue, .rh-pavilion__address, .rh-pavilion__desc, .rh-actions'), {
          opacity: 0, filter: 'blur(5px)', duration: 0.8, stagger: 0.06, delay: 0.45, ease: EASE.out, clearProps: 'filter', scrollTrigger: st,
        })
      })
      gsap.utils.toArray<HTMLElement>('.rh-celebrations__rule').forEach((rule) => {
        gsap.from(rule.querySelectorAll('.rh-draw'), {
          strokeDashoffset: 1, duration: 1.2, stagger: 0.1, ease: EASE.inOut,
          scrollTrigger: { trigger: rule, start: 'top 92%', once: true },
        })
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length] },
  )

  return (
    <section ref={ref} className="rh-section rh-celebrations" aria-label="Celebrations" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="rh-celebrations__head">
        <p className="rh-eyebrow">The ceremonies</p>
        <h2 className="rh-celebrations__title rh-deva" lang="hi">मांगलिक कार्यक्रम</h2>
        <p className="rh-celebrations__sub">
          {sectionId
            ? <CatalogText field="celebrations.sub" label="Celebrations line">Auspicious days of celebration. We would be honoured by your presence at each.</CatalogText>
            : 'Five auspicious days by the lotus lake. We would be honoured by your presence at each.'}
        </p>
      </div>
      <div className="rh-pavilions">
        {data.celebrations.map((event, i) => (
          <div key={event.id} className="rh-pavilions__item">
            {i > 0 ? (
              <svg className="rh-celebrations__rule" viewBox="0 0 140 24" width="140" height="24" aria-hidden="true">
                <path className="rh-draw" pathLength="1" d="M0 12 H54 M86 12 H140" />
                <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M70 2 C74 6 75 10 70 22 C65 10 66 6 70 2 Z M70 22 C66 20 60 16 58 10 C63 11 67 15 70 22 C73 15 77 11 82 10 C80 16 74 20 70 22" />
              </svg>
            ) : null}
            <Pavilion event={event} hosts={hosts} />
          </div>
        ))}
      </div>
      {data.notes?.length ? (
        <div className="rh-celebrations__notes" {...(notesSection ? { 'data-invite-section': notesSection } : {})}>
          {data.notes.map((note) => (
            <p key={note.id} className="rh-celebrations__note">
              <span className="rh-eyebrow">{note.label}</span>
              <span className="rh-body"><CatalogText field={`celebrations.${note.id}`} label={note.label}>{note.text}</CatalogText></span>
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
    { sprite: 'gainda-petal', motion: 'fall', count: 7, size: [12, 20], opacity: [0.45, 0.8], zone: 'margins', color: 'dawn' },
    { sprite: 'diya-mote', motion: 'twinkle', count: 5, size: [9, 14], opacity: [0.35, 0.7], zone: 'upper', color: 'lamp' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

import { useRef } from 'react'
import { formatDayMonth, formatEventDate, gsap, useGSAP } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import garland from '../../assets/generated/event-garland.webp'
import corner from '../../assets/generated/event-corner.webp'
import mehendi from '../../assets/generated/motif-mehendi.webp'
import nikah from '../../assets/generated/motif-nikah.webp'
import walima from '../../assets/generated/motif-walima.webp'
import rose from '../../assets/generated/motif-rose.webp'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import CelebrationsDivider from './Divider'
import './celebrations.css'

function eventMotif(title: string) {
  if (/mehend|mehnd|henna/i.test(title)) return mehendi
  if (/nik[aā]+h|nikkah|ceremony/i.test(title)) return nikah
  if (/wali?ma|reception|dinner/i.test(title)) return walima
  return rose
}

function Celebration({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const { day, month } = formatDayMonth(event.date)
  const maps = getMapLinks(event)
  const sectionId = useCatalogSection(`event-${event.id}`)
  const field = (name: string) => `event-${event.id}.${name}`
  return (
    <article className="an-feast" data-event-id={event.id} {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img className="an-feast__garland" src={garland} alt="" loading="lazy" />
      <div className="an-feast__date" aria-hidden="true"><span>{day}</span><small>{month}</small></div>
      <img className="an-feast__motif" src={eventMotif(event.title)} alt="" loading="lazy" />
      <h3><CatalogText field={field('title')} label="Celebration name">{event.title}</CatalogText></h3>
      <p className="an-feast__when">
        <time dateTime={event.date}><CatalogText field={field('date')} label="Celebration date">{formatEventDate(event.date)}</CatalogText></time>
        {event.time ? <><br/><CatalogText field={field('time')} label="Celebration time">{event.time}</CatalogText></> : null}
      </p>
      <p className="an-feast__venue"><CatalogText field={field('venue')} label="Celebration venue">{event.venue}</CatalogText></p>
      {event.address && <p className="an-feast__address"><CatalogText field={field('address')} label="Celebration address">{event.address}</CatalogText></p>}
      {event.description && <p><CatalogText field={field('description')} label="Celebration note">{event.description}</CatalogText></p>}
      <div className="an-feast__actions">
        <a href={maps.google} target="_blank" rel="noreferrer">Google Maps</a>
        <a href={maps.apple} target="_blank" rel="noreferrer">Apple Maps</a>
        <a href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noreferrer">Google Calendar</a>
        <button type="button" onClick={() => downloadIcs(event, hosts)}>Download .ics</button>
      </div>
      <img className="an-feast__corner" src={corner} alt="" loading="lazy" />
      <img className="an-feast__corner an-feast__corner--right" src={corner} alt="" loading="lazy" />
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = [data.couple.groomName, data.couple.brideName].join(' & ')
  const sectionId = useCatalogSection('celebrations')
  useGSAP(() => {
    if (ctx.reducedMotion) return
    gsap.utils.toArray<HTMLElement>('.an-feast').forEach(card => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 88%', once: true } })
      tl.from(card, { opacity: 0, duration: 0.7 })
        .from(card.querySelector('.an-feast__garland'), { clipPath: 'inset(0 45%)', duration: 0.8, clearProps: 'clipPath' }, 0)
        .from(card.querySelector('.an-feast__motif'), { scale: 0.88, opacity: 0, duration: 0.75 }, 0.12)
        .from(card.querySelectorAll('h3,p,.an-feast__date'), { opacity: 0, stagger: 0.05, duration: 0.6 }, 0.20)
    })
  }, { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations], revertOnUpdate: true })

  if (!data.celebrations.length) return null
  return (
    <section ref={ref} className="an-section an-celebrations" aria-labelledby="an-celebrations-title" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="an-section__inner">
        <h2 id="an-celebrations-title">The celebrations</h2>
        <div className="an-feasts">
          {data.celebrations.map(event => <Celebration key={event.id} event={event} hosts={hosts} />)}
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'celebrations',
  Component: Celebrations,
  particles: [
    { sprite: 'rose-petal', motion: 'fall', count: 4, size: [10, 16], opacity: [0.18, 0.42], zone: 'margins', color: 'ember' },
    { sprite: 'jasmine', motion: 'drift', count: 3, size: [8, 14], opacity: [0.28, 0.48], zone: 'margins', color: 'goldDim' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

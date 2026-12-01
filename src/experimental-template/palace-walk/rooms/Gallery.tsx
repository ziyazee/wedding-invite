/* Palace Walk — Room IV, the arched gallery. One arch-topped panel per celebration (1–N), each
   with directions and calendar links. */

import { useRef } from 'react'
import { useGSAP } from '../core/gsap'
import { reveal } from '../core/motion'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from '../core/links'
import type { CelebrationEvent, WeddingData } from '../core/types'

/** 'YYYY-MM-DD' as a local date (Date() would read it as UTC midnight). */
function parseDay(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d)
}

function EventPanel({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const day = parseDay(event.date)
  const maps = getMapLinks(event)
  return (
    <article className="pw-panel pw-panel--event" data-event-id={event.id}>
      <p className="pw-event__date" aria-hidden="true">
        <span>{String(day.getDate()).padStart(2, '0')}</span>
        {day.toLocaleDateString('en-GB', { month: 'short' })}
      </p>
      <h3>{event.title}</h3>
      <p className="pw-event__when">
        {day.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        <br />
        {event.time}
      </p>
      <p className="pw-event__venue">{event.venue}</p>
      <p className="pw-event__address">{event.address}</p>
      {event.description && <p className="pw-event__desc">{event.description}</p>}
      <div className="pw-actions">
        <a className="pw-btn" href={event.mapUrl ?? maps.google} target="_blank" rel="noreferrer">
          Directions
        </a>
        <a className="pw-btn" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noreferrer">
          Google Calendar
        </a>
        <button type="button" className="pw-btn pw-btn--quiet" onClick={() => downloadIcs(event, hosts)}>
          Apple / Outlook
        </button>
      </div>
    </article>
  )
}

export default function Gallery({ data, reducedMotion }: { data: WeddingData; reducedMotion: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const hosts = `${data.couple.brideName} & ${data.couple.groomName}`

  useGSAP(
    () => {
      if (reducedMotion) return
      root.current?.querySelectorAll('.pw-panel').forEach((el) => reveal(el, { trigger: el, start: 'top 88%' }))
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  return (
    <div className="pw-gallery" ref={root}>
      <header className="pw-plaque">
        <p className="pw-eyebrow">The Gallery</p>
        <h2>{data.celebrations.length === 1 ? 'The Celebration' : 'The Celebrations'}</h2>
      </header>
      {data.celebrations.map((event) => (
        <EventPanel key={event.id} event={event} hosts={hosts} />
      ))}
    </div>
  )
}

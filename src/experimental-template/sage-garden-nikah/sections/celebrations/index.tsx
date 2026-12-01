/* Celebrations — any number of events. Each is a limestone card hung with a jasmine gajra toran whose
   strands end in brass eight-point stars; olive-orchid sprigs hold the lower corners. A cusped date
   plaque, a drawn emblem matched to the event type (henna buta for Mehendi, a ribboned Nikahnama scroll
   for the Nikkah, a dates bowl for the Walima), then venue, map and calendar actions.
   Animation: the toran unfurls from the centre and then sways in a slow breeze, the plaque sets with a
   small turn, details focus in; a silk thread with a star joins one card to the next. */

import { useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap, useGSAP, reveal, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import { PillIcon, khatamPath } from '../ornaments'
import toranSrc from '../../assets/generated/event-toran.webp'
import cornerSrc from '../../assets/generated/event-corner.webp'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import './celebrations.css'

function parseDate(date: string): Date {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

function plaqueParts(date: string) {
  const d = parseDate(date)
  return {
    weekday: d.toLocaleDateString('en-GB', { weekday: 'short' }),
    day: String(d.getDate()),
    month: d.toLocaleDateString('en-GB', { month: 'short' }),
    long: d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  }
}

const EMBLEMS: Record<'henna' | 'nikkah' | 'walima' | 'rosette', ReactNode> = {
  henna: (
    <>
      <path d="M22 26 C14 24 10 17 13 11 C15 7 21 6 23 10 C25 14 21 17 18 15" />
      <path d="M22 26 C24 20 26 14 32 8" />
      <path d="M27 14 C30 14 33 12 34 9 C31 9 28 11 27 14Z M29 19 C32 20 35 19 37 16 C34 15 31 16 29 19Z" />
      <circle cx="17" cy="13" r="0.9" />
      <circle cx="9" cy="22" r="0.8" />
      <circle cx="12" cy="26" r="0.8" />
    </>
  ),
  nikkah: (
    <>
      <path d="M10 9 H34 C37 9 37 14 34 14 H10 C7 14 7 9 10 9Z" />
      <path d="M10 14 V22 C10 25 12 26 14 26 H36 C38 26 39 24 39 22" />
      <path d="M34 14 V22 C34 24 36 26 38 25" />
      <path d="M15 18 H29 M15 21.5 H25" />
      <path d="M22 9 C20 5 17 5 17 7 C17 9 20 9 22 9 C24 9 27 9 27 7 C27 5 24 5 22 9Z" />
      <path d="M22 9 L19 15 M22 9 L25 15" />
    </>
  ),
  walima: (
    <>
      <path d="M7 19 H37 C36 24 30 27 22 27 C14 27 8 24 7 19Z" />
      <path d="M12 19 C12 16 15 15 16 16 C17 17 16 19 16 19 M18 19 C18 15 22 14 23 16 C24 18 23 19 23 19 M25 19 C25 16 29 15 30 17 C31 18 30 19 30 19" />
      <path d="M22 27 V30 M16 30 H28" />
      <path d="M22 12 C24 9 27 8 29 9 C27 11 24 12 22 12Z M22 12 C20 9 17 8 15 9 C17 11 20 12 22 12Z" />
    </>
  ),
  rosette: <path d={khatamPath(10, 22, 17)} />,
}

function emblemFor(title: string): keyof typeof EMBLEMS {
  const t = title.toLowerCase()
  if (/meh(e|n)?n?di|henna/.test(t)) return 'henna'
  if (/nik(k)?ah|aqd|qubool|ceremony/.test(t)) return 'nikkah'
  if (/walima|reception|dinner|feast|banquet/.test(t)) return 'walima'
  return 'rosette'
}

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="sgn-actions">
      <a className="sgn-pill" href={maps.google} target="_blank" rel="noopener noreferrer">
        {PillIcon.pin} Map
      </a>
      <a className="sgn-pill" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {PillIcon.pin} Apple Maps
      </a>
      <a className="sgn-pill" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {PillIcon.cal} Google Calendar
      </a>
      <button type="button" className="sgn-pill" onClick={() => downloadIcs(event, hosts)}>
        {PillIcon.down} Add to calendar (.ics)
      </button>
    </div>
  )
}

function EventCard({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const p = plaqueParts(event.date)
  return (
    <article className="sgn-ev" data-event-id={event.id}>
      <img className="sgn-ev__toran" src={toranSrc} alt="" width={900} height={365} loading="lazy" decoding="async" />
      <span className="sgn-ev__corner sgn-ev__corner--bl" aria-hidden="true">
        <img src={cornerSrc} alt="" width={238} height={246} loading="lazy" decoding="async" />
      </span>
      <span className="sgn-ev__corner sgn-ev__corner--br" aria-hidden="true">
        <img src={cornerSrc} alt="" width={238} height={246} loading="lazy" decoding="async" />
      </span>

      <div className="sgn-ev__plaque" aria-hidden="true">
        <svg viewBox="0 0 80 96">
          <path
            className="sgn-ev__plaque-stone"
            d="M4 94 V34 C4 28 8 25 12 25 C12 19 17 15 22 16 C23 9 30 5 35 6 L40 1 L45 6 C50 5 57 9 58 16 C63 15 68 19 68 25 C72 25 76 28 76 34 V94 Z"
          />
          <path
            className="sgn-ev__plaque-line"
            d="M10 90 V36 C10 32 13 30 16 30 C16 25 20 22 24 23 C25 17 31 13 36 14 L40 9 L44 14 C49 13 55 17 56 23 C60 22 64 25 64 30 C67 30 70 32 70 36 V90 Z"
          />
        </svg>
        <span className="sgn-ev__wd">{p.weekday}</span>
        <span className="sgn-ev__day">{p.day}</span>
        <span className="sgn-ev__mo">{p.month}</span>
      </div>

      <div className="sgn-ev__body">
        <h3 className="sgn-ev__title">{event.title}</h3>
        <div className="sgn-ev__emblem" aria-hidden="true">
          <i />
          <svg viewBox="0 0 44 32">{EMBLEMS[emblemFor(event.title)]}</svg>
          <i />
        </div>
        <p className="sgn-ev__when">
          {p.long}
          <span className="sgn-ev__sep" aria-hidden="true">·</span>
          {event.time}
        </p>
        <p className="sgn-ev__venue">{event.venue}</p>
        <p className="sgn-ev__address">{event.address}</p>
        {event.description ? <p className="sgn-ev__desc">{event.description}</p> : null}
        <Actions event={event} hosts={hosts} />
      </div>
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = `${data.couple.brideName} & ${data.couple.groomName}`
  const count = data.celebrations.length

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sgn-celebrations__head > *', { trigger: '.sgn-celebrations__head', stagger: 0.12 })

      gsap.utils.toArray<HTMLElement>('.sgn-ev').forEach((card) => {
        const st = { trigger: card, start: 'top 84%', once: true }
        const toran = card.querySelector('.sgn-ev__toran')
        gsap.from(card, { opacity: 0, scale: 0.965, duration: 1.2, ease: EASE.out, scrollTrigger: st })
        gsap.from(toran, {
          opacity: 0,
          clipPath: 'inset(0 50% 0 50%)',
          duration: 1.6,
          delay: 0.15,
          ease: EASE.expo,
          clearProps: 'clipPath',
          scrollTrigger: st,
        })
        gsap.fromTo(toran, { rotation: -0.5 }, { rotation: 0.5, duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
        gsap.from(card.querySelectorAll('.sgn-ev__corner'), {
          opacity: 0,
          scale: 0.4,
          duration: 1,
          stagger: 0.1,
          delay: 0.4,
          ease: 'back.out(1.6)',
          scrollTrigger: st,
        })
        gsap.from(card.querySelector('.sgn-ev__plaque'), { opacity: 0, scale: 0.7, rotation: -8, duration: 1, delay: 0.35, ease: EASE.expo, scrollTrigger: st })
        gsap.from(card.querySelectorAll('.sgn-ev__body > *'), {
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.9,
          stagger: 0.07,
          delay: 0.5,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
      })

      gsap.utils.toArray<HTMLElement>('.sgn-celebrations__link').forEach((link) => {
        gsap.from(link.children, {
          opacity: 0,
          scale: 0.5,
          duration: 0.8,
          stagger: 0.12,
          ease: EASE.out,
          scrollTrigger: { trigger: link, start: 'top 90%', once: true },
        })
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, count] },
  )

  return (
    <section ref={ref} className="sgn-section sgn-celebrations" aria-label="Celebrations">
      <div className="sgn-celebrations__head">
        <p className="sgn-eyebrow">The celebrations</p>
        <h2 className="sgn-title">
          Days of <em>joy</em> &amp; blessing
        </h2>
        <p className="sgn-lede">
          {count === 1 ? 'We would love you to join us.' : `${count} gatherings, one union. We would love you to join us.`}
        </p>
      </div>
      <div className="sgn-celebrations__list">
        {data.celebrations.map((event, i) => (
          <div key={event.id} className="sgn-celebrations__item">
            {i > 0 ? (
              <div className="sgn-celebrations__link" aria-hidden="true">
                <i />
                <svg viewBox="0 0 20 20">
                  <path d={khatamPath(8, 10, 10)} />
                </svg>
                <i />
              </div>
            ) : null}
            <EventCard event={event} hosts={hosts} />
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
    { sprite: 'jasmine', motion: 'fall', count: 7, size: [11, 17], opacity: [0.6, 0.9], zone: 'full', color: 'jasmine' },
    { sprite: 'gilt-mote', motion: 'twinkle', count: 6, size: [8, 13], opacity: [0.25, 0.7], zone: 'margins', color: 'goldBright' },
    { sprite: 'olive-leaf', motion: 'drift', count: 3, size: [12, 17], opacity: [0.3, 0.55], zone: 'margins', color: 'sage' },
  ],
}

export default plugin

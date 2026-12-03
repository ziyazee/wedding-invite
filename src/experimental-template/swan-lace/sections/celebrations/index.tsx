/* Celebrations — a string of pearls ties a stack of event cards together. Each card is an ivory panel
   under a quilted-silk swag with a ribbon-tailed lace date plaque, a motif drawn for that kind of event
   (flutes, rings, cloche, notes, teacup, blooms), two hydrangea bouquets in the lower corners, and
   map and calendar links. Works for any number of events.
   Animation: the pearl string grows with the scroll; each swag unfurls, plaque, motif and bouquets
   settle in on their own, and the text focus-pulls in. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, formatDayMonth, parseEventDate, lacePath, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import CelebrationsDivider from './Divider'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import swag from '../../assets/generated/event-swag.webp'
import bloom from '../../assets/generated/event-corner.webp'
import './celebrations.css'

const Icon = {
  pin: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15 C3 10 3 7 3 6 a5 5 0 0 1 10 0 c0 1 0 4 -5 9Z" /><circle cx="8" cy="6" r="1.6" /></svg>,
  cal: <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" /><path d="M2 7 H14 M5 1.5 V4.5 M11 1.5 V4.5" /></svg>,
  down: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" /></svg>,
}

type MotifKind = 'flutes' | 'rings' | 'dinner' | 'music' | 'teacup' | 'bouquet'

/** Pick a motif from the event's id/title so renamed or added events still get a sensible one. */
function motifFor(event: CelebrationEvent): MotifKind {
  const key = `${event.id} ${event.title}`.toLowerCase()
  if (/(welcome|drinks|cocktail|toast|champagne|rehearsal|aperitif)/.test(key)) return 'flutes'
  if (/(ceremony|wedding|vows|marriage|exchange|aisle)/.test(key)) return 'rings'
  if (/(dinner|banquet|reception|feast|supper|gala)/.test(key)) return 'dinner'
  if (/(danc|party|disco|band|music|after)/.test(key)) return 'music'
  if (/(brunch|breakfast|tea|farewell|morning|lunch)/.test(key)) return 'teacup'
  return 'bouquet'
}

/** Small hand-drawn motifs, one per event kind. 32x32, stroke only. */
function Motif({ kind }: { kind: MotifKind }) {
  switch (kind) {
    case 'flutes': // two champagne flutes, leaning together
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <g transform="translate(11 17) rotate(-16)">
            <path d="M-3 -12 H3 L2.4 -2 C2.2 1 -2.2 1 -2.4 -2Z" />
            <path d="M0 1 V10 M-4 10.5 H4" />
          </g>
          <g transform="translate(21 17) rotate(16)">
            <path d="M-3 -12 H3 L2.4 -2 C2.2 1 -2.2 1 -2.4 -2Z" />
            <path d="M0 1 V10 M-4 10.5 H4" />
          </g>
          <path d="M16 3 V6.4 M14.3 4.7 H17.7" />
          <path d="M9.6 3.6 V3.7 M22.4 3.6 V3.7" strokeWidth="1.8" />
        </svg>
      )
    case 'rings': // two interlocked bands, one with a stone
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="12" cy="19" r="7.5" />
          <circle cx="20" cy="19" r="7.5" />
          <path d="M20 11.5 L17.6 8.4 L20 5.4 L22.4 8.4Z" />
        </svg>
      )
    case 'dinner': // a silver cloche on a plate
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 22 C5 13.5 10 10 16 10 C22 10 27 13.5 27 22Z" />
          <path d="M16 10 V8 M14.4 6.6 a1.6 1.6 0 1 1 3.2 0" />
          <path d="M3 24.6 H29" />
          <path d="M9 17 C10 14.6 12 13.4 14 13" />
        </svg>
      )
    case 'music': // a pair of beamed notes
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M11 22.4 V8.6 L23.4 6.2 V20" />
          <path d="M11 13 L23.4 10.6" />
          <ellipse cx="8.2" cy="22.8" rx="3.2" ry="2.4" />
          <ellipse cx="20.6" cy="20.5" rx="3.2" ry="2.4" />
        </svg>
      )
    case 'teacup': // cup, handle, saucer and two curls of steam
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M6 12.4 H22 C22 20 19 24 14 24 C9 24 6 20 6 12.4Z" />
          <path d="M22 14 C27.6 14 27.6 20.6 21 20.6" />
          <path d="M4 27.4 H24" />
          <path d="M11 9 C9 7 13 5.6 11 3 M16.4 9 C14.4 7 18.4 5.6 16.4 3" />
        </svg>
      )
    default: // a small spray of blooms
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 28 V17" />
          <path d="M16 24 C12 24 9 22 8 19 C12 19 15 21 16 24 M16 22 C20 22 23 20 24 17 C20 17 17 19 16 22" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="16" cy="6.8" rx="2.6" ry="4.2" transform={`rotate(${a} 16 12)`} />
          ))}
          <circle cx="16" cy="12" r="1.5" />
        </svg>
      )
  }
}

/** "Saturday 19 June 2027", matching the Opening's British order. */
function formatWhen(date: string): string {
  return parseEventDate(date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

const PLAQUE_EDGE = lacePath(42, 42, 37, 37, 22)

/** Date plaque: a lace-edged ivory medallion with a beaded ring, hung from two silk ribbon tails. */
function DatePlaque({ date }: { date: string }) {
  const { day, month } = formatDayMonth(date)
  return (
    <div className="sw-plaque" aria-hidden="true">
      <svg viewBox="0 0 84 108">
        <path className="sw-plaque__tail" d="M33 74 L26 104 L33 99 L38 106 L44 76Z" />
        <path className="sw-plaque__tail" d="M51 74 L58 104 L51 99 L46 106 L40 76Z" />
        <path className="sw-plaque__lace" d={PLAQUE_EDGE} />
        <circle className="sw-plaque__beads" cx="42" cy="42" r="31" />
        <circle className="sw-plaque__ring" cx="42" cy="42" r="26.5" />
      </svg>
      <span className="sw-plaque__day">{day}</span>
      <span className="sw-plaque__month">{month}</span>
    </div>
  )
}

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="sw-actions">
      <a className="sw-link" href={maps.google} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Map
      </a>
      <a className="sw-link" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Apple Maps
      </a>
      <a className="sw-link" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {Icon.cal} Calendar
      </a>
      <button type="button" className="sw-link" onClick={() => downloadIcs(event, hosts)}>
        {Icon.down} .ics
      </button>
    </div>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = `${data.couple.groomName} & ${data.couple.brideName}`

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sw-celebrations__head > *', { trigger: '.sw-celebrations__head', stagger: 0.12 })

      gsap.from('.sw-timeline__string', {
        scaleY: 0,
        ease: 'none',
        transformOrigin: '50% 0%',
        scrollTrigger: { trigger: '.sw-timeline', start: 'top 70%', end: 'bottom 70%', scrub: 0.8 },
      })

      gsap.utils.toArray<HTMLElement>('.sw-event').forEach((card) => {
        const st = { trigger: card, start: 'top 82%', once: true }
        gsap.from(card.querySelector('.sw-event__card'), { opacity: 0, scale: 0.97, duration: 1, ease: EASE.out, scrollTrigger: st })
        // swag unfurls from its top edge (clip is cleared afterwards so nothing overhanging is cut)
        gsap.from(card.querySelector('.sw-event__swag'), {
          clipPath: 'inset(0 0 100% 0)',
          opacity: 0,
          duration: 1.5,
          ease: EASE.expo,
          clearProps: 'clipPath',
          scrollTrigger: st,
        })
        gsap.from(card.querySelector('.sw-plaque'), {
          scale: 0.6,
          opacity: 0,
          transformOrigin: '50% 0%',
          duration: 1.1,
          delay: 0.35,
          ease: 'back.out(1.5)',
          scrollTrigger: st,
        })
        // blooms are flipped with CSS, so they fade rather than scale
        gsap.from(card.querySelectorAll('.sw-event__bloom'), {
          opacity: 0,
          filter: 'blur(8px)',
          duration: 1.4,
          stagger: 0.14,
          delay: 0.4,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.sw-event__body > :not(.sw-plaque)'), {
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.9,
          stagger: 0.07,
          delay: 0.45,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length] },
  )

  return (
    <section ref={ref} className="sw-section sw-celebrations" aria-label="Celebrations">
      <div className="sw-celebrations__head">
        <p className="sw-eyebrow">The celebrations</p>
        <h2 className="sw-title">Join us for every moment</h2>
      </div>
      <div className="sw-timeline">
        <span className="sw-timeline__string" aria-hidden="true" />
        <div className="sw-events">
          {data.celebrations.map((event) => (
            <article key={event.id} className="sw-event" data-event-id={event.id}>
              <div className="sw-event__card">
                <img className="sw-event__swag" src={swag} alt="" loading="lazy" decoding="async" />
                <img className="sw-event__bloom sw-event__bloom--l" src={bloom} alt="" loading="lazy" decoding="async" />
                <img className="sw-event__bloom sw-event__bloom--r" src={bloom} alt="" loading="lazy" decoding="async" />
                <div className="sw-event__body">
                  <DatePlaque date={event.date} />
                  <div className="sw-event__motif">
                    <Motif kind={motifFor(event)} />
                  </div>
                  <h3 className="sw-event__title">{event.title}</h3>
                  <p className="sw-event__when">
                    {formatWhen(event.date)}
                    <span className="sw-event__sep" aria-hidden="true"> · </span>
                    {event.time}
                  </p>
                  <p className="sw-event__venue">{event.venue}</p>
                  <p className="sw-event__address">{event.address}</p>
                  {event.description ? <p className="sw-event__desc">{event.description}</p> : null}
                  <Actions event={event} hosts={hosts} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'celebrations',
  Component: Celebrations,
  particles: [
    { sprite: 'floret', motion: 'fall', count: 7, size: [12, 20], opacity: [0.45, 0.8], zone: 'margins', color: 'powder' },
    { sprite: 'pearl', motion: 'twinkle', count: 6, size: [7, 11], opacity: [0.4, 0.9], zone: 'margins', color: 'pearl' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

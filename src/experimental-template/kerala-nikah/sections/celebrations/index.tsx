/* Celebrations — "Days of Barakah". A painted mulla toran hangs over the list; each card is its own
   flexible lime-wash slip with a still-life resting on its top edge (matched to the event), an octagonal
   khatam date plaque and one bouquet corner. Map and calendar actions come from ./links.
   Animation: toran parts from its centre and then sways on its rail; cards wash open left to right,
   the still-life settles, the plaque turns square, the bouquets bloom. Depth: toran and still-lifes
   run ahead of the page, the cards hold their ground. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, formatDayMonth, formatEventDate, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import CelebrationsDivider from './Divider'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import toranSrc from '../../assets/generated/celebration-mulla-toran.webp'
import cornerSrc from '../../assets/generated/celebration-corner.webp'
import plaqueSrc from '../../assets/generated/date-plaque.webp'
import nischayamSrc from '../../assets/generated/motif-nischayam.webp'
import mailanchiSrc from '../../assets/generated/motif-mailanchi.webp'
import nikahSrc from '../../assets/generated/motif-nikah.webp'
import salkaramSrc from '../../assets/generated/motif-salkaram.webp'
import './celebrations.css'

/** Pick the painted still-life by words in the title or id; anything else gets the nikah mahr set. */
function motifFor(event: CelebrationEvent): string {
  const key = `${event.id} ${event.title}`.toLowerCase()
  if (/nischay|engage|kurukkal|manassamatham|ring|betroth/.test(key)) return nischayamSrc
  if (/mailanchi|mehndi|mehendi|henna|mylanchi|haldi/.test(key)) return mailanchiSrc
  if (/salkaram|virunnu|walima|reception|feast|biriyani|dinner|puyyapla/.test(key)) return salkaramSrc
  return nikahSrc
}

const Icon = {
  pin: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15 C3 10 3 7 3 6 a5 5 0 0 1 10 0 c0 1 0 4 -5 9Z" /><circle cx="8" cy="6" r="1.6" /></svg>,
  cal: <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" /><path d="M2 7 H14 M5 1.5 V4.5 M11 1.5 V4.5" /></svg>,
  down: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" /></svg>,
}

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="kn-actions">
      <a className="kn-pill" href={maps.google} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Map
      </a>
      <a className="kn-pill" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Apple Maps
      </a>
      <a className="kn-pill" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {Icon.cal} Calendar
      </a>
      <button type="button" className="kn-pill" onClick={() => downloadIcs(event, hosts)}>
        {Icon.down} .ics
      </button>
    </div>
  )
}


function Card({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const { day, month } = formatDayMonth(event.date)
  return (
    <article className="kn-slip" data-event-id={event.id}>
      <div className="kn-slip__still kn-depth" data-depth="-0.03">
        <img className="kn-slip__motif" src={motifFor(event)} alt="" width={360} height={300} loading="lazy" decoding="async" />
      </div>
      <img className="kn-slip__corner kn-slip__corner--l" src={cornerSrc} alt="" width={340} height={405} loading="lazy" decoding="async" />
      <img className="kn-slip__corner kn-slip__corner--r" src={cornerSrc} alt="" width={340} height={405} loading="lazy" decoding="async" />
      <header className="kn-slip__head">
        <div className="kn-slip__plaque">
          <img src={plaqueSrc} alt="" width={280} height={284} loading="lazy" decoding="async" />
          <span className="kn-slip__day">{day}</span>
          <span className="kn-slip__month">{month}</span>
        </div>
        <h3 className="kn-slip__title">{event.title}</h3>
        <p className="kn-slip__when">{formatEventDate(event.date)}</p>
        {event.time ? <p className="kn-slip__time">{event.time}</p> : null}
      </header>
      <p className="kn-slip__venue">{event.venue}</p>
      <p className="kn-slip__address">{event.address}</p>
      {event.description ? <p className="kn-slip__desc">{event.description}</p> : null}
      <Actions event={event} hosts={hosts} />
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = `${data.couple.groomName} & ${data.couple.brideName}`

  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.kn-celebrations__toran', { clipPath: 'inset(0 50% 0 50%)', opacity: 0, duration: 1.6, ease: EASE.expo })
      // The toran hangs from a rail: a slow sway from its top centre.
      gsap.fromTo('.kn-celebrations__toran', { rotate: -0.8 }, { rotate: 0.8, duration: 4.8, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0%' })
      reveal('.kn-celebrations__head > *', { trigger: '.kn-celebrations__head', stagger: 0.12 })

      gsap.utils.toArray<HTMLElement>('.kn-slip').forEach((card) => {
        const st = { trigger: card, start: 'top 84%', once: true }
        gsap.from(card, { clipPath: 'inset(0 100% 0 0)', duration: 1.3, ease: EASE.expo, scrollTrigger: st })
        gsap.from(card.querySelector('.kn-slip__plaque'), { rotate: -45, scale: 0.6, opacity: 0, duration: 1, delay: 0.3, ease: EASE.expo, scrollTrigger: st })
        gsap.from(card.querySelector('.kn-slip__motif'), { opacity: 0, scale: 0.82, duration: 1.1, delay: 0.5, ease: EASE.out, scrollTrigger: st })
        gsap.from(card.querySelectorAll('.kn-slip__corner'), { opacity: 0, scale: 0.5, duration: 1, delay: 0.7, stagger: 0.12, transformOrigin: '50% 100%', ease: EASE.out, scrollTrigger: st })
      })
      gsap.utils.toArray<HTMLElement>('.kn-celebrations__rule').forEach((rule) => {
        gsap.from(rule.querySelectorAll('.kn-draw'), {
          strokeDashoffset: 1, duration: 1.2, ease: EASE.inOut,
          scrollTrigger: { trigger: rule, start: 'top 90%', once: true },
        })
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length] },
  )

  return (
    <section ref={ref} className="kn-section kn-celebrations" aria-label="Celebrations">
      <div className="kn-celebrations__toranwrap kn-depth" data-depth="-0.05">
        <img className="kn-celebrations__toran" src={toranSrc} alt="" width={960} height={407} decoding="async" />
      </div>
      <div className="kn-celebrations__head">
        <p className="kn-eyebrow">The celebrations</p>
        <h2 className="kn-title">Days of Barakah</h2>
        <p className="kn-celebrations__sub">Four gatherings, one blessing. Come for every one of them.</p>
      </div>
      <div className="kn-slips">
        {data.celebrations.map((event, i) => (
          <div key={event.id} className="kn-slips__item">
            {i > 0 ? (
              <svg className="kn-celebrations__rule" viewBox="0 0 120 12" width="120" height="12" aria-hidden="true">
                <path className="kn-draw" pathLength="1" d="M0 6 H46 M74 6 H120" />
                <path className="kn-draw" pathLength="1" d="M60 0 L63.5 4.5 L69 6 L63.5 7.5 L60 12 L56.5 7.5 L51 6 L56.5 4.5 Z" />
              </svg>
            ) : null}
            <Card event={event} hosts={hosts} />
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
    { sprite: 'cardamom', motion: 'drift', count: 5, size: [14, 22], opacity: [0.3, 0.55], zone: 'margins', color: 'emerald' },
    { sprite: 'mulla', motion: 'fall', count: 7, size: [12, 18], opacity: [0.5, 0.85], zone: 'full', color: 'mulla' },
    { sprite: 'khatam', motion: 'twinkle', count: 4, size: [10, 16], opacity: [0.25, 0.5], zone: 'margins', color: 'goldBright' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

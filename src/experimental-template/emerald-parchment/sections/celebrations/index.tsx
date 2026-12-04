/* Celebrations — "Evenings of joy", an arcade of evenings. Each event is its own content-driven
   panel under a carved brass arcade cornice with bell drops, marked by the objects of that evening
   (mylanchi henna and duff; lantern, teak window and the mahr box; the sealed biryani pot with
   sulaimani and dates; a pierced khatam rosette for anything else) and a brass 8-point star date
   plaque. Islimi vines grow from the panel's lower corners. Any number of events.
   Animation: cornice opens from its centre, the bells sway, the plaque turns into place, the
   still-life comes into focus, vines unveil from their corners; a lantern chain links the evenings. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, formatDayMonth, formatEventDate, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import CelebrationsDivider from './Divider'
import { downloadIcs, getGoogleCalendarUrl, getMapLinks } from './links'
import corniceSrc from '../../assets/generated/event-arch-cornice.webp'
import cornerSrc from '../../assets/generated/event-islimi-corner.webp'
import plaqueSrc from '../../assets/generated/date-plaque.webp'
import mylanchiSrc from '../../assets/generated/motif-mylanchi.webp'
import nikahSrc from '../../assets/generated/motif-nikah.webp'
import walimaSrc from '../../assets/generated/motif-walima.webp'
import khatamSrc from '../../assets/generated/motif-khatam.webp'
import './celebrations.css'

interface Motif {
  kind: 'mylanchi' | 'nikah' | 'walima' | 'gathering'
  src: string
  /** Optional Arabic word set as live text (Aref Ruqaa; non-scriptural words only). */
  arabic?: string
  line: string
}

/** Match the evening by words in its title or id; anything unknown is a gathering. */
function motifFor(event: CelebrationEvent): Motif {
  const key = `${event.id} ${event.title}`.toLowerCase()
  if (/mylanchi|mailanchi|mehndi|mehendi|henna|മൈലാഞ്ചി/.test(key)) {
    return { kind: 'mylanchi', src: mylanchiSrc, line: 'An evening of henna and song' }
  }
  if (/nikah|nikkah|nikaah|നിക്കാഹ്/.test(key)) {
    return { kind: 'nikah', src: nikahSrc, arabic: 'نِكَاح', line: 'The sacred contract' }
  }
  if (/walima|valima|walimah|reception|salkaram|സൽക്കാരം/.test(key)) {
    return { kind: 'walima', src: walimaSrc, arabic: 'وَلِيمَة', line: 'A feast in celebration' }
  }
  return { kind: 'gathering', src: khatamSrc, line: 'With family and friends' }
}

const Icon = {
  pin: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 15 C3 10 3 7 3 6 a5 5 0 0 1 10 0 c0 1 0 4 -5 9Z" /><circle cx="8" cy="6" r="1.6" /></svg>,
  cal: <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" /><path d="M2 7 H14 M5 1.5 V4.5 M11 1.5 V4.5" /></svg>,
  down: <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2 V10 M4.5 7 L8 10.5 L11.5 7 M3 14 H13" /></svg>,
}

function Actions({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const maps = getMapLinks(event)
  return (
    <div className="ep-actions">
      <a className="ep-tab" href={maps.google} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Map
      </a>
      <a className="ep-tab" href={maps.apple} target="_blank" rel="noopener noreferrer">
        {Icon.pin} Apple Maps
      </a>
      <a className="ep-tab" href={getGoogleCalendarUrl(event, hosts)} target="_blank" rel="noopener noreferrer">
        {Icon.cal} Calendar
      </a>
      <button type="button" className="ep-tab" onClick={() => downloadIcs(event, hosts)}>
        {Icon.down} .ics
      </button>
    </div>
  )
}

function Evening({ event, hosts }: { event: CelebrationEvent; hosts: string }) {
  const { day, month } = formatDayMonth(event.date)
  const motif = motifFor(event)
  return (
    <article className={`ep-evening ep-evening--${motif.kind}`} data-event-id={event.id}>
      <img className="ep-evening__cornice" src={corniceSrc} alt="" width={900} height={204} loading="lazy" decoding="async" />
      <img className="ep-evening__corner ep-evening__corner--l" src={cornerSrc} alt="" width={300} height={309} loading="lazy" decoding="async" />
      <img className="ep-evening__corner ep-evening__corner--r" src={cornerSrc} alt="" width={300} height={309} loading="lazy" decoding="async" />

      <div className="ep-evening__still">
        <img className="ep-evening__motif" src={motif.src} alt="" loading="lazy" decoding="async" />
      </div>
      {motif.arabic ? (
        <p className="ep-evening__arabic ep-ruqaa" lang="ar" dir="rtl">{motif.arabic}</p>
      ) : null}
      <p className="ep-evening__line">{motif.line}</p>

      <header className="ep-evening__head">
        <div className="ep-evening__plaque">
          <img src={plaqueSrc} alt="" width={320} height={327} loading="lazy" decoding="async" />
          <span className="ep-evening__day">{day}</span>
          <span className="ep-evening__month">{month}</span>
        </div>
        <div className="ep-evening__titles">
          <h3 className="ep-evening__title">{event.title}</h3>
          <p className="ep-evening__when">{formatEventDate(event.date)}</p>
          {event.time ? <p className="ep-evening__time">{event.time}</p> : null}
        </div>
      </header>

      <div className="ep-evening__place">
        <p className="ep-evening__venue">{event.venue}</p>
        <p className="ep-evening__address">{event.address}</p>
        {event.description ? <p className="ep-evening__desc">{event.description}</p> : null}
      </div>
      <Actions event={event} hosts={hosts} />
    </article>
  )
}

function Celebrations({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const hosts = `${data.couple.brideName} & ${data.couple.groomName}`

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.ep-celebrations__head > *', { trigger: '.ep-celebrations__head', stagger: 0.12 })
      gsap.from('.ep-celebrations__head .ep-draw', { strokeDashoffset: 1, duration: 1.4, ease: EASE.inOut, scrollTrigger: { trigger: '.ep-celebrations__head', start: 'top 84%', once: true } })

      gsap.utils.toArray<HTMLElement>('.ep-evening').forEach((card) => {
        const st = { trigger: card, start: 'top 84%', once: true }
        gsap.from(card, { opacity: 0, scale: 0.97, duration: 1.1, ease: EASE.expo, scrollTrigger: st })
        gsap.from(card.querySelector('.ep-evening__cornice'), { clipPath: 'inset(0 50% 0 50%)', opacity: 0, duration: 1.4, delay: 0.15, ease: EASE.expo, clearProps: 'clipPath', scrollTrigger: st })
        gsap.from(card.querySelector('.ep-evening__motif'), { opacity: 0, scale: 0.86, filter: 'blur(8px)', duration: 1.2, delay: 0.45, ease: EASE.out, clearProps: 'filter', scrollTrigger: st })
        gsap.from(card.querySelector('.ep-evening__plaque'), { opacity: 0, rotate: -45, scale: 0.6, duration: 1.1, delay: 0.6, ease: EASE.expo, scrollTrigger: st })
        gsap.from(card.querySelectorAll('.ep-evening__arabic, .ep-evening__line, .ep-evening__titles > *, .ep-evening__place > *, .ep-tab'), {
          opacity: 0, filter: 'blur(5px)', duration: 0.85, stagger: 0.06, delay: 0.55, ease: EASE.out, clearProps: 'filter', scrollTrigger: st,
        })
        // Vines are mirrored with CSS: unveil them from the corner instead of scaling.
        gsap.from(card.querySelectorAll('.ep-evening__corner'), { opacity: 0, clipPath: 'inset(0 100% 100% 0)', duration: 1.3, delay: 0.75, stagger: 0.12, ease: EASE.out, clearProps: 'clipPath', scrollTrigger: st })
      })
      // The bell drops on each cornice catch a draft.
      gsap.utils.toArray<HTMLElement>('.ep-evening__cornice').forEach((el, i) => {
        gsap.fromTo(el, { rotate: -0.6 }, { rotate: 0.6, duration: 4.4 + i * 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0%' })
      })
      gsap.utils.toArray<HTMLElement>('.ep-celebrations__link').forEach((link) => {
        gsap.from(link.querySelectorAll('.ep-draw'), { strokeDashoffset: 1, duration: 1.2, stagger: 0.1, ease: EASE.inOut, scrollTrigger: { trigger: link, start: 'top 90%', once: true } })
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, data.celebrations.length] },
  )

  return (
    <section ref={ref} className="ep-section ep-celebrations" aria-label="Celebrations">
      <div className="ep-celebrations__head">
        <p className="ep-eyebrow">The celebrations</p>
        <h2 className="ep-title">Evenings of joy</h2>
        <p className="ep-celebrations__sub">Join us, in shā’ Allāh, for each gathering.</p>
        <svg className="ep-starrule" width="180" height="16" viewBox="0 0 180 16" aria-hidden="true">
          <path className="ep-draw" pathLength="1" d="M2 8 H70 M110 8 H178 M78 8 L90 2 L102 8 L90 14 Z" />
        </svg>
      </div>
      <div className="ep-evenings">
        {data.celebrations.map((event, i) => (
          <div key={event.id} className="ep-evenings__item">
            {i > 0 ? (
              <svg className="ep-celebrations__link" viewBox="0 0 24 70" width="24" height="70" aria-hidden="true">
                <path className="ep-draw" pathLength="1" d="M12 0 V30 M9 8 H15 M9 18 H15" />
                <path className="ep-draw" pathLength="1" d="M12 30 L18 38 L12 52 L6 38 Z" />
                <path className="ep-draw" pathLength="1" d="M12 52 V70" />
              </svg>
            ) : null}
            <Evening event={event} hosts={hosts} />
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
    { sprite: 'henna', motion: 'fall', count: 6, size: [9, 14], opacity: [0.35, 0.7], zone: 'margins', color: 'henna' },
    { sprite: 'rosePetal', motion: 'fall', count: 5, size: [10, 16], opacity: [0.3, 0.6], zone: 'full', color: 'rose' },
    { sprite: 'khatam', motion: 'twinkle', count: 4, size: [8, 12], opacity: [0.2, 0.5], zone: 'margins', color: 'goldBright' },
  ],
  Divider: CelebrationsDivider,
}

export default plugin

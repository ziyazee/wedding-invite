/* Programme — the order of the day along an olive-vine spine, then guest notes and the dress palette.
   Each moment has an octagonal brass medallion with a hand-drawn icon: a cusped archway for arrival,
   arched double doors for the entrance, a sealed Nikahnama folio, a domed cloche for the Walima and a
   rising eight-point star for the closing dua. Aniconic, halal imagery only.
   Animation: the spine grows with the scroll, leaves unfurl beside it, medallions turn into place,
   tablets settle, silk swatches fall into a row. */

import { useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap, useGSAP, reveal, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { khatamPath, starPath } from '../ornaments'
import './programme.css'

const ICONS: Record<string, ReactNode> = {
  arrival: (
    <>
      <path d="M5 21 V11 C5 9 6.5 8 8 8 C8 6 10 4.5 12 3 C14 4.5 16 6 16 8 C17.5 8 19 9 19 11 V21" />
      <path d="M3 21 H21 M8.5 21 V13 C8.5 11.5 10 10.5 12 9.5 C14 10.5 15.5 11.5 15.5 13 V21" />
    </>
  ),
  entrance: (
    <>
      <path d="M5 21 V10 C5 6 8 3.5 12 3 C16 3.5 19 6 19 10 V21 Z" />
      <path d="M12 3.4 V21 M10 13 V14.5 M14 13 V14.5" />
      <path d="M7.5 18 H10 M14 18 H16.5" />
    </>
  ),
  nikkah: (
    <>
      <path d="M6 3 H15 L19 7 V21 H6 Z" />
      <path d="M15 3 V7 H19 M9 10 H16 M9 13 H16 M9 16 H12.5" />
      <circle cx="15.5" cy="17.5" r="2.4" />
    </>
  ),
  dinner: (
    <>
      <path d="M4 17 C4 11 7.5 7.5 12 7.5 C16.5 7.5 20 11 20 17 Z" />
      <path d="M2.5 17 H21.5 M5 20 H19 M12 7.5 V5.5 M10.5 5.5 H13.5" />
      <path d="M8 12.5 C9 11 10.2 10.3 11.4 10" />
    </>
  ),
  dua: (
    <>
      <path d={khatamPath(6.4, 12, 12)} />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 1.6 V3.4 M12 20.6 V22.4 M1.6 12 H3.4 M20.6 12 H22.4 M4.6 4.6 L5.9 5.9 M18.1 18.1 L19.4 19.4 M19.4 4.6 L18.1 5.9 M5.9 18.1 L4.6 19.4" />
    </>
  ),
}

const FALLBACK_ICON = <path d={starPath(8, 7, 4, 12, 12)} />

function Programme({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const items = data.programme ?? []
  const notes = data.guestNotes ?? []
  const dress = data.dressCode

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sgn-programme__head > *', { trigger: '.sgn-programme__head', stagger: 0.12 })
      if (items.length) {
        gsap.from('.sgn-programme__spine', {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.sgn-programme__list', start: 'top 75%', end: 'bottom 70%', scrub: 0.8 },
        })
        gsap.utils.toArray<HTMLElement>('.sgn-moment').forEach((row) => {
          const st = { trigger: row, start: 'top 84%', once: true }
          gsap.from(row.querySelector('.sgn-moment__node'), { opacity: 0, scale: 0.5, rotation: -45, duration: 1, ease: 'back.out(1.6)', scrollTrigger: st })
          gsap.from(row.querySelectorAll('.sgn-moment__leaf'), { opacity: 0, duration: 1.1, delay: 0.3, stagger: 0.12, ease: EASE.out, scrollTrigger: st })
          gsap.from(row.querySelectorAll('.sgn-moment__time, .sgn-moment__text > *'), {
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.9,
            stagger: 0.08,
            delay: 0.15,
            ease: EASE.out,
            clearProps: 'filter',
            scrollTrigger: st,
          })
        })
      }
      if (notes.length) {
        reveal('.sgn-programme__sub--notes', { trigger: '.sgn-programme__sub--notes' })
        reveal('.sgn-tablet', { trigger: '.sgn-programme__tablets', stagger: 0.14, duration: 1.1 })
      }
      if (dress) {
        reveal('.sgn-programme__dress > p', { trigger: '.sgn-programme__dress', stagger: 0.1 })
        gsap.from('.sgn-swatch__silk', {
          opacity: 0,
          scale: 0.4,
          rotation: -40,
          duration: 1.1,
          stagger: 0.12,
          ease: 'back.out(1.5)',
          scrollTrigger: { trigger: '.sgn-programme__swatches', start: 'top 88%', once: true },
        })
        reveal('.sgn-swatch__name', { trigger: '.sgn-programme__swatches', stagger: 0.1, delay: 0.4 })
      }
    },
    { scope: ref, dependencies: [ctx.reducedMotion, items.length, notes.length, dress?.swatches.length] },
  )

  if (!items.length && !notes.length && !dress) return null

  return (
    <section ref={ref} className="sgn-section sgn-programme" aria-label="Programme">
      <div className="sgn-section__inner">
        <div className="sgn-programme__head">
          <p className="sgn-eyebrow">Order of the day</p>
          <h2 className="sgn-title">
            The <em>programme</em>
          </h2>
        </div>

        {items.length ? (
          <div className="sgn-programme__list">
            <span className="sgn-programme__spine" aria-hidden="true" />
            <ol className="sgn-programme__moments">
            {items.map((item, i) => (
              <li key={`${item.time}-${item.title}`} className={`sgn-moment${i % 2 ? ' is-alt' : ''}`}>
                <span className="sgn-moment__time">{item.time}</span>
                <span className="sgn-moment__node" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{ICONS[item.icon ?? ''] ?? FALLBACK_ICON}</svg>
                </span>
                <svg className="sgn-moment__leaf sgn-moment__leaf--a" viewBox="0 0 12 20" aria-hidden="true">
                  <path d="M1 19 C1 11 4 4 11 1 C11 9 8 16 1 19Z" />
                </svg>
                <svg className="sgn-moment__leaf sgn-moment__leaf--b" viewBox="0 0 12 20" aria-hidden="true">
                  <path d="M1 19 C1 11 4 4 11 1 C11 9 8 16 1 19Z" />
                </svg>
                <div className="sgn-moment__text">
                  <h3 className="sgn-moment__title">{item.title}</h3>
                  {item.note ? <p className="sgn-moment__note">{item.note}</p> : null}
                </div>
              </li>
            ))}
            </ol>
          </div>
        ) : null}

        {notes.length ? (
          <>
            <p className="sgn-eyebrow sgn-programme__sub sgn-programme__sub--notes">Good to know</p>
            <div className="sgn-programme__tablets">
              {notes.map((n) => (
                <div key={n.title} className="sgn-tablet">
                  <svg className="sgn-tablet__mark" viewBox="0 0 24 24" aria-hidden="true">
                    <path d={khatamPath(10, 12, 12)} />
                    <circle cx="12" cy="12" r="2.4" />
                  </svg>
                  <h3 className="sgn-tablet__title">{n.title}</h3>
                  <p className="sgn-tablet__text">{n.text}</p>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {dress ? (
          <div className="sgn-programme__dress">
            <p className="sgn-eyebrow sgn-programme__sub">Dress code</p>
            <p className="sgn-programme__dress-note">{dress.note}</p>
            <ul className="sgn-programme__swatches">
              {dress.swatches.map((s) => (
                <li key={s.hex} className="sgn-swatch">
                  <span className="sgn-swatch__silk" style={{ backgroundColor: s.hex }} aria-hidden="true" />
                  <span className="sgn-swatch__name">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'programme',
  Component: Programme,
  particles: [
    { sprite: 'olive-leaf', motion: 'drift', count: 5, size: [12, 18], opacity: [0.35, 0.6], zone: 'margins', color: 'sage' },
    { sprite: 'jasmine', motion: 'fall', count: 4, size: [10, 15], opacity: [0.6, 0.9], zone: 'margins', color: 'jasmine' },
    { sprite: 'shamsa-star', motion: 'twinkle', count: 4, size: [11, 16], opacity: [0.2, 0.55], zone: 'margins', color: 'gold' },
  ],
}

export default plugin

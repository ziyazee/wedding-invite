/* Venue — the garden pavilion. The banner (from the layout's media slot) sits in a brass-hairline frame
   with khatam corner pins; a limestone cartouche overlaps its foot, crowned by a sixteen-point compass
   shamsa that turns gently with the scroll. Venue name, address, a practical note and directions.
   Falls back to the Nikkah event's venue when no `venue` is set. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, MediaSlot, EASE } from '../../core'
import type { SectionPlugin, SectionProps, VenueInfo } from '../../core'
import { PillIcon, khatamPath, starPath } from '../ornaments'
import './venue.css'

const PINS = ['tl', 'tr', 'bl', 'br'] as const

function resolveVenue(data: SectionProps['data']): VenueInfo | null {
  if (data.venue) return data.venue
  const main = data.celebrations.find((e) => /nik(k)?ah/i.test(e.title)) ?? data.celebrations[0]
  return main ? { name: main.venue, address: main.address, mapUrl: main.mapUrl } : null
}

function Compass() {
  return (
    <svg className="sgn-venue__compass" viewBox="0 0 100 100" aria-hidden="true">
      <circle className="sgn-venue__compass-disc" cx="50" cy="50" r="47" />
      <circle className="sgn-venue__compass-ring" cx="50" cy="50" r="42" />
      <g className="sgn-venue__compass-rose">
        <path className="sgn-venue__compass-star sgn-venue__compass-star--minor" d={starPath(16, 36, 22, 50, 50)} />
        <path className="sgn-venue__compass-star" d={starPath(4, 38, 9, 50, 50)} />
        <path className="sgn-venue__compass-inlay" d={khatamPath(12, 50, 50)} />
        <circle className="sgn-venue__compass-hub" cx="50" cy="50" r="3" />
      </g>
      <text className="sgn-venue__compass-n" x="50" y="10.5" textAnchor="middle">N</text>
    </svg>
  )
}

function Venue({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const venue = resolveVenue(data)
  const media = ctx.media

  useGSAP(
    () => {
      if (ctx.reducedMotion || !venue) return
      reveal('.sgn-venue__head > *', { trigger: '.sgn-venue__head', stagger: 0.12 })
      gsap.from('.sgn-venue__frame', {
        opacity: 0,
        clipPath: 'inset(8% 8% 8% 8%)',
        duration: 1.6,
        ease: EASE.expo,
        clearProps: 'clipPath',
        scrollTrigger: { trigger: '.sgn-venue__frame', start: 'top 82%', once: true },
      })
      gsap.from('.sgn-venue__pin', {
        opacity: 0,
        scale: 0,
        rotation: -90,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.6,
        ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '.sgn-venue__frame', start: 'top 82%', once: true },
      })
      const cardSt = { trigger: '.sgn-venue__card', start: 'top 86%', once: true }
      gsap.from('.sgn-venue__card', { opacity: 0, scale: 0.96, duration: 1.1, ease: EASE.out, scrollTrigger: cardSt })
      gsap.from('.sgn-venue__compass', { opacity: 0, scale: 0.5, duration: 1.2, delay: 0.2, ease: EASE.expo, scrollTrigger: cardSt })
      gsap.fromTo(
        '.sgn-venue__compass-rose',
        { rotation: -30, svgOrigin: '50 50' },
        { rotation: 30, svgOrigin: '50 50', ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 } },
      )
      reveal('.sgn-venue__card-body > *', { trigger: '.sgn-venue__card', stagger: 0.08, delay: 0.35 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, venue?.name] },
  )

  if (!venue) return null
  const q = encodeURIComponent(`${venue.name}, ${venue.address}`)
  const directions = venue.mapUrl ?? `https://www.google.com/maps/dir/?api=1&destination=${q}`

  return (
    <section ref={ref} className="sgn-section sgn-venue" aria-label="Venue">
      <div className="sgn-section__inner">
        <div className="sgn-venue__head">
          <p className="sgn-eyebrow">The venue</p>
          <h2 className="sgn-title">
            Where we <em>gather</em>
          </h2>
        </div>

        {media ? (
          <div className="sgn-venue__frame">
            <MediaSlot media={{ ...media, overlay: 'none', slot: 'banner', parallax: true }} reducedMotion={ctx.reducedMotion} />
            {PINS.map((p) => (
              <svg key={p} className={`sgn-venue__pin sgn-venue__pin--${p}`} viewBox="0 0 20 20" aria-hidden="true">
                <path d={khatamPath(9, 10, 10)} />
                <circle cx="10" cy="10" r="2.2" />
              </svg>
            ))}
          </div>
        ) : null}

        <div className={`sgn-venue__card${media ? '' : ' is-solo'}`}>
          <Compass />
          <div className="sgn-venue__card-body">
            <h3 className="sgn-venue__name">{venue.name}</h3>
            <p className="sgn-venue__address">{venue.address}</p>
            {venue.note ? <p className="sgn-venue__note">{venue.note}</p> : null}
            <div className="sgn-actions">
              <a className="sgn-pill" href={directions} target="_blank" rel="noopener noreferrer">
                {PillIcon.route} Directions
              </a>
              <a className="sgn-pill" href={`https://maps.apple.com/?q=${q}`} target="_blank" rel="noopener noreferrer">
                {PillIcon.pin} Apple Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'venue',
  Component: Venue,
  media: 'self',
  particles: [
    { sprite: 'olive-leaf', motion: 'drift', count: 5, size: [12, 18], opacity: [0.35, 0.6], zone: 'margins', color: 'sage' },
    { sprite: 'gilt-mote', motion: 'float', count: 6, size: [8, 12], opacity: [0.25, 0.6], zone: 'full', color: 'goldBright' },
    { sprite: 'jasmine', motion: 'fall', count: 3, size: [10, 14], opacity: [0.6, 0.9], zone: 'margins', color: 'jasmine' },
  ],
}

export default plugin

/* Opening — always first and fixed. A closed powder-blue envelope sealed with a swan seal and a silk tassel.
   Tap: the tassel shivers, the seal lifts away, the envelope dissolves onto lace-trimmed drapes that
   gather to either side, and the names settle onto ivory paper between them.
   Scroll is locked until the tap. Reduced motion: no gate; the drapes are already gathered, names visible.
   Placement (390x844, measured from the artwork): the flap tip sits at 58% of the height; the lower 16%
   of the plate is empty paper, so the hint lives at the bottom and the seal hangs in the middle. */

import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MediaSlot, EASE } from '../../core'
import type { CelebrationEvent, SectionPlugin, SectionProps } from '../../core'
import OpeningDivider from './Divider'
import drapes from '../../assets/generated/opening-curtains.jpg'
import seal from '../../assets/generated/seal-tassel.webp'
import './opening.css'

function formatLongDate(iso: string): string {
  const d = new Date(iso)
  const weekday = d.toLocaleDateString('en-GB', { weekday: 'long' })
  const rest = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  return `${weekday} · ${rest}`
}

function mainEvent(events: CelebrationEvent[], weddingDate: string): CelebrationEvent | undefined {
  const day = weddingDate.slice(0, 10)
  return events.find((e) => /ceremony|wedding|vows/i.test(e.title) && e.date === day) ?? events.find((e) => e.date === day) ?? events[0]
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate } = data
  const venue = mainEvent(data.celebrations, weddingDate)
  const media = ctx.media
  const needsTap = !ctx.reducedMotion

  const sectionRef = useRef<HTMLElement>(null)
  const openTl = useRef<gsap.core.Timeline | null>(null)
  const [opened, setOpened] = useState(!needsTap)

  // Lock scroll until the invitation is opened.
  useEffect(() => {
    if (!needsTap) return
    ctx.scroll.stop()
    return () => ctx.scroll.start()
  }, [needsTap, ctx.scroll])

  const { contextSafe } = useGSAP(
    () => {
      if (ctx.reducedMotion) return

      // Idle: the tassel sways, the hint breathes.
      gsap.set('.sw-opening__seal', { transformOrigin: '50% 6%' })
      gsap.fromTo('.sw-opening__seal', { rotation: -2.4 }, { rotation: 2.4, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.fromTo('.sw-opening__cta-text', { opacity: 0.45 }, { opacity: 1, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      // Everything revealed after the tap, built paused so the pre-reveal state is set before paint.
      const tl = gsap.timeline({ paused: true })
      tl.to('.sw-opening__cta', { opacity: 0, duration: 0.4, ease: 'power1.out', pointerEvents: 'none' }, 0)
        // seal: shiver, then lift away
        .to('.sw-opening__seal', { rotation: 5, duration: 0.09, repeat: 7, yoyo: true, ease: 'sine.inOut', overwrite: 'auto' }, 0.05)
        .to('.sw-opening__seal', { scale: 1.2, opacity: 0, filter: 'blur(7px)', duration: 0.9, ease: EASE.out }, 0.75)
        // envelope dissolves onto the drapes
        .to('.sw-opening__plate', { opacity: 0, scale: 1.06, duration: 1.5, ease: 'power2.inOut' }, 0.95)
        // drapes gather to either side (scaleX keeps the lace leading edge visible)
        .to('.sw-opening__drape--l', { scaleX: 0.33, duration: 2.6, ease: 'power3.inOut' }, 1.7)
        .to('.sw-opening__drape--r', { scaleX: 0.33, duration: 2.6, ease: 'power3.inOut' }, 1.7)
        // names
        .from('.sw-opening__script', { opacity: 0, filter: 'blur(10px)', duration: 1.6, ease: EASE.out }, 2.5)
        .from('.sw-opening__name--groom', { opacity: 0, filter: 'blur(14px)', scale: 1.05, duration: 1.6, ease: EASE.out }, 2.8)
        .from('.sw-opening__amp', { opacity: 0, scale: 0.7, duration: 1.1, ease: EASE.out }, 3.2)
        .from('.sw-opening__name--bride', { opacity: 0, filter: 'blur(14px)', scale: 1.05, duration: 1.6, ease: EASE.out }, 3.4)
        .from('.sw-opening__orn .sw-draw', { strokeDashoffset: 1, duration: 1.6, stagger: 0.1, ease: 'power2.inOut' }, 3.9)
        .from('.sw-opening__date, .sw-opening__venue', { opacity: 0, filter: 'blur(6px)', duration: 1.2, stagger: 0.2, ease: EASE.out }, 4.2)
        .from('.sw-opening__hint', { opacity: 0, duration: 1 }, 5)
      tl.progress(0)
      openTl.current = tl
    },
    { scope: sectionRef, dependencies: [ctx.reducedMotion] },
  )

  const handleOpen = contextSafe(() => {
    if (opened) return
    setOpened(true)
    ctx.scroll.start()
    ctx.music.start()
    openTl.current?.play()
  })

  return (
    <section
      ref={sectionRef}
      className={`sw-section sw-opening${ctx.reducedMotion ? ' is-static' : ''}${opened ? ' is-opened' : ''}`}
      aria-label="Wedding invitation"
    >
      <div className="sw-opening__paper" aria-hidden="true" />

      <div className="sw-opening__reveal">
        <p className="sw-opening__script">We are getting married</p>
        <h1 className="sw-opening__names">
          <span className="sw-opening__name--groom">{couple.groomName}</span>
          <span className="sw-opening__amp">and</span>
          <span className="sw-opening__name--bride">{couple.brideName}</span>
        </h1>
        <svg className="sw-opening__orn" width="170" height="16" viewBox="0 0 170 16" aria-hidden="true">
          <path className="sw-draw" pathLength="1" d="M0 8 H66" />
          <path className="sw-draw" pathLength="1" d="M85 2 C89 5 92 7 96 8 C92 9 89 11 85 14 C81 11 78 9 74 8 C78 7 81 5 85 2Z" />
          <path className="sw-draw" pathLength="1" d="M104 8 H170" />
        </svg>
        <p className="sw-opening__date">{formatLongDate(weddingDate)}</p>
        {venue ? (
          <p className="sw-opening__venue">
            {venue.venue}
            <span aria-hidden="true"> · </span>
            {venue.address.split(',')[0]}
          </p>
        ) : null}
      </div>

      <div className="sw-opening__drape sw-opening__drape--l" style={{ backgroundImage: `url(${drapes})` }} aria-hidden="true" />
      <div className="sw-opening__drape sw-opening__drape--r" style={{ backgroundImage: `url(${drapes})` }} aria-hidden="true" />

      {media ? (
        <div className="sw-opening__plate">
          <MediaSlot
            className="sw-opening__media"
            media={{ ...media, overlay: 'none', slot: 'background' }}
            reducedMotion={ctx.reducedMotion}
            priority
          />
          <img className="sw-opening__seal" src={seal} alt="" decoding="async" fetchPriority="high" />
        </div>
      ) : null}

      {needsTap && !opened ? (
        <button type="button" className="sw-opening__cta" onClick={handleOpen} aria-label="Open the invitation">
          <span className="sw-opening__cta-text">Tap to open</span>
        </button>
      ) : null}

      <div className="sw-opening__hint" aria-hidden="true">
        Scroll
        <i />
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'opening',
  Component: Opening,
  media: 'self',
  particles: [
    { sprite: 'feather', motion: 'fall', count: 5, size: [14, 24], opacity: [0.5, 0.85], zone: 'full', color: 'pearl' },
    { sprite: 'pearl', motion: 'twinkle', count: 6, size: [7, 12], opacity: [0.35, 0.9], zone: 'margins', color: 'pearl' },
  ],
  Divider: OpeningDivider,
}

export default plugin

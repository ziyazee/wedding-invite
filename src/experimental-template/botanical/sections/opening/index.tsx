/* Opening — a cotton-rag card rising from a wax-sealed envelope, laid on cream paper among gypsophila
   and sage linen. The plate is placed on a 9:16 stage that covers the viewport, so the live text
   (Bismillah, the cover verse of An-Naba 78:8, the couple's names and the date) stays registered to
   the painted card at any phone aspect. No tap gate.
   Animation: the stage breathes in slowly; the Bismillah inks in, the verse settles, the names lift
   out of a soft blur, an olive sprig draws itself, and the gold seal catches a slow glint. */

import { useRef } from 'react'
import { gsap, useGSAP, MediaSlot, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import OpeningDivider from './Divider'
import './opening.css'

const BISMILLAH = 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'

function formatCardDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate, coverVerse } = data
  const media = ctx.media
  const sectionRef = useRef<HTMLElement>(null)
  const sectionId = useCatalogSection('opening')
  const groomName = <CatalogText field="opening.groom" label="Groom name">{couple.groomName}</CatalogText>
  const brideName = <CatalogText field="opening.bride" label="Bride name">{couple.brideName}</CatalogText>

  useGSAP(
    (_context, safe) => {
      if (ctx.reducedMotion) return

      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      tl.from('.bt-opening__bismillah', { opacity: 0, filter: 'blur(6px)', duration: 1.6 }, 0)
        .from('.bt-opening__lead', { opacity: 0, letterSpacing: '0.5em', duration: 1.5 }, 0.45)
        .from('.bt-opening__pairs', { opacity: 0, filter: 'blur(8px)', scale: 0.94, duration: 1.4 }, 0.8)
        .from('.bt-opening__ref', { opacity: 0, duration: 1 }, 1.1)
        .from('.bt-opening__name--first', { opacity: 0, filter: 'blur(12px)', scale: 1.05, duration: 1.6 }, 1.35)
        .from('.bt-opening__amp', { opacity: 0, scale: 0.7, duration: 1.1 }, 1.8)
        .from('.bt-opening__name--second', { opacity: 0, filter: 'blur(12px)', scale: 1.05, duration: 1.6 }, 1.95)
        .from('.bt-opening__sprig .bt-draw', { strokeDashoffset: 1, duration: 1.5, stagger: 0.06, ease: 'power2.inOut' }, 2.5)
        .from('.bt-opening__sprig .bt-opening__leaf', { opacity: 0, scale: 0.4, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.05 }, 2.9)
        .from('.bt-opening__date', { opacity: 0, letterSpacing: '0.45em', duration: 1.3 }, 3.1)
        .fromTo('.bt-opening__glint', { opacity: 0, rotate: -40 }, { opacity: 1, rotate: 40, duration: 1.6, ease: 'sine.inOut' }, 3.3)
        .to('.bt-opening__glint', { opacity: 0, duration: 0.9 }, 4.6)
        .from('.bt-opening__hint', { opacity: 0, duration: 1 }, 3.8)
      tl.progress(0)

      // The whole stage breathes, so the text never slips off the painted card.
      gsap.to('.bt-opening__stage', { scale: 1.04, duration: 26, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      // Every timer is cleared on revert, so a StrictMode re-run never plays a dead timeline.
      let played = false
      const timers: number[] = []
      const play = () => {
        if (played) return
        played = true
        tl.play()
      }
      const img = sectionRef.current?.querySelector<HTMLImageElement>('.bt-media__el')
      const go = safe!(() => timers.push(window.setTimeout(play, 300)))
      if (img?.complete) go()
      else img?.addEventListener('load', go, { once: true })
      timers.push(window.setTimeout(play, 2500))
      return () => {
        img?.removeEventListener('load', go)
        timers.forEach((t) => window.clearTimeout(t))
      }
    },
    { scope: sectionRef, dependencies: [ctx.reducedMotion, media?.src] },
  )

  return (
    <section ref={sectionRef} className="bt-section bt-opening" aria-label="Wedding invitation" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="bt-opening__stage">
        {media ? (
          <MediaSlot
            className="bt-opening__media"
            media={{ ...media, overlay: 'none', slot: 'background' }}
            reducedMotion={ctx.reducedMotion}
            priority
          />
        ) : null}

        <span className="bt-opening__seal" aria-hidden="true">
          <i className="bt-opening__glint" />
        </span>

        <div className="bt-opening__card">
          <p className="bt-opening__bismillah bt-arabic" lang="ar" dir="rtl">
            {BISMILLAH}
          </p>
          {coverVerse ? (
            <p className="bt-opening__verse">
              <span className="bt-opening__lead">{coverVerse.lead}</span>
              <span className="bt-opening__pairs bt-script">{coverVerse.script}</span>
              <span className="bt-opening__ref">{coverVerse.reference}</span>
            </p>
          ) : null}
          <h1 className="bt-opening__names">
            <span className="bt-opening__name bt-opening__name--first bt-script">{data.brideFirst ? brideName : groomName}</span>
            <span className="bt-opening__amp">and</span>
            <span className="bt-opening__name bt-opening__name--second bt-script">{data.brideFirst ? groomName : brideName}</span>
          </h1>
          <svg className="bt-opening__sprig" viewBox="0 0 160 18" aria-hidden="true">
            <path className="bt-draw" pathLength="1" d="M8 10 C40 8 60 12 80 9 C100 6 120 10 152 8" />
            <path className="bt-opening__leaf" d="M34 9 C30 3 24 2 21 3 C23 7 28 9 34 9Z" />
            <path className="bt-opening__leaf" d="M50 10 C46 16 40 17 37 16 C39 12 44 10 50 10Z" />
            <path className="bt-opening__leaf" d="M66 10 C62 4 57 2 53 3 C55 7 60 10 66 10Z" />
            <circle className="bt-opening__leaf" cx="80" cy="9" r="2.2" />
            <path className="bt-opening__leaf" d="M94 8 C98 2 103 1 107 2 C105 6 100 8 94 8Z" />
            <path className="bt-opening__leaf" d="M110 9 C114 15 120 16 123 15 C121 11 116 9 110 9Z" />
            <path className="bt-opening__leaf" d="M126 8 C130 2 136 1 139 2 C137 6 132 8 126 8Z" />
          </svg>
          <p className="bt-opening__date">
            <time dateTime={weddingDate.slice(0, 10)}><CatalogText field="opening.date" label="Wedding date">{formatCardDate(weddingDate)}</CatalogText></time>
          </p>
        </div>

        <div className="bt-opening__hint" aria-hidden="true">
          <span>Scroll</span>
          <svg viewBox="0 0 12 22">
            <path d="M6 1 V19 M2 15 L6 20 L10 15" />
            <path d="M6 9 C3 8 2 6 2 4 C4 4 6 6 6 9Z M6 12 C9 11 10 9 10 7 C8 7 6 9 6 12Z" />
          </svg>
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'opening',
  Component: Opening,
  media: 'self',
  particles: [
    { sprite: 'gypsophila', motion: 'twinkle', count: 6, size: [12, 20], opacity: [0.55, 0.9], zone: 'margins', color: 'petal' },
    { sprite: 'pollen', motion: 'float', count: 7, size: [6, 12], opacity: [0.35, 0.7], zone: 'full', color: 'pollen' },
  ],
  Divider: OpeningDivider,
}

export default plugin

/* Closing — "The Covenant Sanctuary". A deep olive plaster oval wreathed in garden roses, olive and
   gypsophila above a limestone ledge with trailing silk ribbons. Inside the oval: Ar-Rum 30:21 in
   Arabic and English, "May Allah bless our union", a double-oval monogram, the names and the date.
   Below the ledge, a paper colophon carries the Prophetic Nikah dua and the couple's note.
   Animation: the verse lands word by word, the monogram's ovals and laurel draw on, the names lift
   out of a blur; gold pollen rises through the oval. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import sanctuary from '../../assets/generated/closing-olive-sanctuary.jpg'
import './closing.css'

const NIKAH_DUA = 'بَارَكَ ٱللَّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ'

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Monogram({ a, b }: { a: string; b: string }) {
  return (
    <div className="bt-closing__mono" aria-hidden="true">
      <svg viewBox="0 0 120 80">
        <ellipse className="bt-draw" pathLength="1" cx="60" cy="40" rx="34" ry="37" />
        <ellipse className="bt-draw" pathLength="1" cx="60" cy="40" rx="29.5" ry="32.5" />
        <path className="bt-draw" pathLength="1" d="M24 58 C14 50 10 38 13 24 M96 58 C106 50 110 38 107 24" />
        <path className="bt-draw" pathLength="1" d="M15 48 C10 46 8 42 8 38 M13 36 C8 33 7 29 8 25 M105 48 C110 46 112 42 112 38 M107 36 C112 33 113 29 112 25" />
      </svg>
      <span className="bt-closing__mono-letters bt-script">
        {a}
        <i>&amp;</i>
        {b}
      </span>
    </div>
  )
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple, verse } = data
  const closingLine = data.closingLine ?? 'May Allah bless our union'
  const blessing = data.blessing ?? 'May Allah bless you both, shower His blessings upon you both, and unite you both in goodness.'
  const sectionId = useCatalogSection('closing')
  const [first, second] = data.brideFirst ? [couple.brideName, couple.groomName] : [couple.groomName, couple.brideName]

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      const trigger = '.bt-closing__oval'
      gsap.from('.bt-closing__art', { opacity: 0, scale: 1.05, duration: 2, ease: EASE.out, scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      reveal('.bt-closing__arabic', { trigger, start: 'top 75%', duration: 1.4 })
      reveal('.bt-closing__translation .bt-word', { trigger, start: 'top 70%', stagger: 0.025, duration: 0.8, delay: 0.4 })
      reveal('.bt-closing__ref, .bt-closing__line', { trigger, start: 'top 60%', stagger: 0.2, delay: 0.9 })
      drawOn('.bt-closing__mono .bt-draw', { trigger: '.bt-closing__mono', stagger: 0.12, duration: 1.4 })
      gsap.from('.bt-closing__mono-letters', { opacity: 0, filter: 'blur(8px)', duration: 1.4, delay: 0.6, clearProps: 'filter', scrollTrigger: { trigger: '.bt-closing__mono', start: 'top 85%', once: true } })
      gsap.from('.bt-closing__names', {
        opacity: 0,
        filter: 'blur(10px)',
        scale: 1.05,
        duration: 1.8,
        ease: EASE.expo,
        clearProps: 'filter',
        scrollTrigger: { trigger: '.bt-closing__names', start: 'top 90%', once: true },
      })
      reveal('.bt-closing__date', { trigger: '.bt-closing__names', start: 'top 90%', delay: 0.5 })
      reveal('.bt-closing__colophon > *', { trigger: '.bt-closing__colophon', stagger: 0.14 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="bt-section bt-closing" aria-label="Closing" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="bt-closing__stage">
        <img className="bt-closing__art" src={sanctuary} alt="" width={720} height={1280} loading="lazy" decoding="async" />
        <div className="bt-closing__oval">
          {verse ? (
            <figure className="bt-closing__verse">
              <p className="bt-closing__arabic bt-arabic" lang="ar" dir="rtl">
                {verse.arabic}
              </p>
              <blockquote className="bt-closing__translation">
                <Words text={verse.translation} />
              </blockquote>
              <figcaption className="bt-closing__ref">{verse.reference}</figcaption>
            </figure>
          ) : null}
          <p className="bt-closing__line">{closingLine}</p>
          <Monogram a={first.charAt(0)} b={second.charAt(0)} />
          <p className="bt-closing__names bt-script">
            <CatalogText field="closing.first" label="First name">{first}</CatalogText> <span>&amp;</span> <CatalogText field="closing.second" label="Second name">{second}</CatalogText>
          </p>
          <p className="bt-closing__date"><CatalogText field="closing.date" label="Wedding date">{formatLong(data.weddingDate)}</CatalogText></p>
        </div>
      </div>

      <div className="bt-closing__colophon">
        <p className="bt-closing__dua bt-arabic" lang="ar" dir="rtl">
          {NIKAH_DUA}
        </p>
        <p className="bt-closing__blessing"><CatalogText field="closing.blessing" label="Blessing">{blessing}</CatalogText></p>
        {data.personalNote ? <p className="bt-body bt-closing__note"><CatalogText field="closing.note" label="Closing note">{data.personalNote}</CatalogText></p> : null}
        <p className="bt-closing__foot">With love &amp; duas</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'pollen', motion: 'rise', count: 10, size: [6, 13], opacity: [0.35, 0.8], zone: 'upper', color: 'pollen' },
    { sprite: 'gypsophila', motion: 'twinkle', count: 4, size: [12, 18], opacity: [0.55, 0.9], zone: 'margins', color: 'petal' },
  ],
}

export default plugin

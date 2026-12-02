/* Couple — lamp-lit Nalukettu Poomukham.
   Crowned by the kuruthola & thookkuvilakku valance; each flexible kasavu-trimmed tharavad card
   carries a carved rosewood mukhappu crest at top and inward-facing nettipattam elephants at base. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, Words, useDepthParallax } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import valanceSrc from '../../assets/generated/couple-kuruthola-valance.webp'
import crestSrc from '../../assets/generated/family-mukhappu-crest.webp'
import gajaCornerSrc from '../../assets/generated/family-gaja-corner.webp'
import CoupleDivider from './Divider'
import './couple.css'

const DEFAULT_HEADING =
  'Before the sacred flame of the Nilavilakku and with the blessings of our elders, we invite you to celebrate the auspicious Vivaham of'

interface FamilyCardProps {
  side: 'groom' | 'bride'
  label: string
  father: string
  mother: string
  fullName: string
  place?: string
}

function FamilyCard({ side, label, father, mother, fullName, place }: FamilyCardProps) {
  const who = side === 'groom' ? 'Groom' : 'Bride'
  return (
    <article className={`kd-family kd-family--${side}`}>
      <img className="kd-family__crest" src={crestSrc} alt="" width="640" height="570" loading="lazy" decoding="async" />
      {father || mother ? <p className="kd-family__label"><CatalogText field={`couple.${side}-label`} label={`${who} family label`}>{label}</CatalogText></p> : null}
      {father ? <p className="kd-family__parent"><CatalogText field={`couple.${side}-father`} label={`${who} family`}>{father}</CatalogText></p> : null}
      {father && mother ? <p className="kd-family__amp" aria-hidden="true">&amp;</p> : null}
      {mother ? <p className="kd-family__parent"><CatalogText field={`couple.${side}-mother`} label={`${who} family, continued`}>{mother}</CatalogText></p> : null}
      <h3 className="kd-family__name"><CatalogText field={`couple.${side}`} label={`${who} name`}>{fullName}</CatalogText></h3>
      {place ? <p className="kd-family__place">{place}</p> : null}
      {/* Left elephant faces right (inward); right elephant mirrors (-1, 1) to face left (inward)! */}
      <img className="kd-family__corner kd-family__corner--l" src={gajaCornerSrc} alt="" width="380" height="388" loading="lazy" decoding="async" />
      <img className="kd-family__corner kd-family__corner--r" src={gajaCornerSrc} alt="" width="380" height="388" loading="lazy" decoding="async" />
    </article>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const heading = data.heading ?? DEFAULT_HEADING
  const ref = useRef<HTMLElement>(null)
  const sectionId = useCatalogSection('couple')
  const groomCard = (
    <FamilyCard
      side="groom"
      label={couple.groomParentLabel ?? 'Son of'}
      father={couple.groomFather}
      mother={couple.groomMother}
      fullName={couple.groomFullName}
      place={couple.groomPlace}
    />
  )
  const brideCard = (
    <FamilyCard
      side="bride"
      label={couple.brideParentLabel ?? 'Daughter of'}
      father={couple.brideFather}
      mother={couple.brideMother}
      fullName={couple.brideFullName}
      place={couple.bridePlace}
    />
  )

  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.kd-couple__valancewrap', { trigger: ref.current, start: 'top 90%', duration: 1.15 })
      gsap.to('.kd-couple__lampglow', {
        opacity: 0.92,
        scale: 1.12,
        duration: 2.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.9,
      })
      reveal('.kd-couple__eyebrow, .kd-couple__title', { trigger: '.kd-couple__title', stagger: 0.14 })
      gsap.from('.kd-couple__heading .kd-word', {
        opacity: 0,
        filter: 'blur(5px)',
        duration: 0.65,
        stagger: 0.032,
        ease: 'power2.out',
        clearProps: 'filter',
        scrollTrigger: { trigger: '.kd-couple__heading', start: 'top 86%', once: true },
      })
      reveal('.kd-family--groom', { trigger: '.kd-family--groom', duration: 1.1 })
      drawOn('.kd-couple__thali .kd-draw', { trigger: '.kd-couple__thali', duration: 1.45, stagger: 0.12 })
      reveal('.kd-couple__thali-sub', { trigger: '.kd-couple__thali', delay: 0.3, duration: 0.95 })
      reveal('.kd-family--bride', { trigger: '.kd-family--bride', duration: 1.1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="kd-section kd-couple" aria-labelledby="kd-couple-title" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="kd-couple__kasavu-weave kd-depth" data-depth="0.1" aria-hidden="true" />

      <div className="kd-couple__valancewrap kd-depth" data-depth="-0.03" aria-hidden="true">
        <span className="kd-couple__lampglow kd-couple__lampglow--l" />
        <span className="kd-couple__lampglow kd-couple__lampglow--r" />
        <img className="kd-couple__valance" src={valanceSrc} alt="" width="960" height="387" decoding="async" />
      </div>

      <div className="kd-section__inner">
        <p className="kd-malayalam kd-couple__eyebrow" lang="ml">ശുഭ വിവാഹം</p>
        <h2 id="kd-couple-title" className="kd-couple__title">Two Tharavads, One Sacred Flame</h2>
        <p className="kd-couple__heading">
          {sectionId ? <CatalogText field="couple.heading" label="Invitation line">{heading}</CatalogText> : <Words text={heading} />}
        </p>

        {data.brideFirst ? brideCard : groomCard}

        {/* Sacred Kerala Aalila Thali strung on turmeric-dyed manjal charadu */}
        <div className="kd-couple__thali" aria-hidden="true">
          <svg width="220" height="62" viewBox="0 0 220 62">
            <path className="kd-draw" pathLength="1" d="M16 14 C56 30 88 32 110 32 C132 32 164 30 204 14" />
            <circle cx="94" cy="31" r="2.2" className="kd-fill-gold" />
            <circle cx="126" cy="31" r="2.2" className="kd-fill-gold" />
            {/* Banyan-leaf Aalila Thali pendant */}
            <path
              className="kd-draw"
              pathLength="1"
              d="M110 31 V36 M110 58 C109 53 102 49 100 43 C98.5 38.5 102.5 35.5 106.5 37 C108.5 37.8 109.5 39.2 110 40.5 C110.5 39.2 111.5 37.8 113.5 37 C117.5 35.5 121.5 38.5 120 43 C118 49 111 53 110 58 Z"
            />
            <path className="kd-draw" pathLength="1" d="M110 40.5 V54" />
          </svg>
          <span className="kd-couple__thali-sub">Mangalya Suthram</span>
        </div>

        {data.brideFirst ? groomCard : brideCard}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'couple',
  Component: Couple,
  particles: [
    { sprite: 'mulla', motion: 'fall', count: 7, size: [11, 17], opacity: [0.4, 0.82], zone: 'margins', color: 'ivory' },
    { sprite: 'aalila', motion: 'drift', count: 5, size: [14, 20], opacity: [0.28, 0.62], zone: 'margins', color: 'gold' },
    { sprite: 'firefly', motion: 'twinkle', count: 8, size: [8, 14], opacity: [0.2, 0.65], zone: 'full', color: 'lamp' },
  ],
  Divider: CoupleDivider,
}

export default plugin

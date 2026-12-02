/* Couple — "Our Families". An orangery garland of olive, gypsophila and garden roses hangs from the
   top edge; below it the hosts' invitation, then two family panels, each crowned by a carved
   limestone pediment with a stone laurel wreath and finished with olive-and-gypsophila corners,
   joined by a drawn olive stem that carries "with" and Ma sha' Allah. No seals or envelope cues.
   Animation: the garland unfurls from its roses; each panel settles while its pediment rises
   from the cornice line and the corners bloom out of a blur; the stem draws itself with the scroll. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import CoupleDivider from './Divider'
import valance from '../../assets/generated/couple-botanical-valance.webp'
import crest from '../../assets/generated/family-orangery-crest.webp'
import corner from '../../assets/generated/family-gypsophila-corner.webp'
import './couple.css'

const MASHALLAH = 'مَا شَاءَ ٱللَّٰهُ'

interface FamilyCardProps {
  side: 'bride' | 'groom'
  name: string
  label: string
  father: string
  mother: string
}

function FamilyCard({ side, name, label, father, mother }: FamilyCardProps) {
  const who = side === 'groom' ? 'Groom' : 'Bride'
  return (
    <article className={`bt-family bt-family--${side}`}>
      <img className="bt-family__crest" src={crest} alt="" width={600} height={237} loading="lazy" decoding="async" />
      <div className="bt-family__paper">
        <img className="bt-family__corner bt-family__corner--l" src={corner} alt="" loading="lazy" decoding="async" />
        <img className="bt-family__corner bt-family__corner--r" src={corner} alt="" loading="lazy" decoding="async" />
        <div className="bt-family__body">
          <h2 className="bt-family__name"><CatalogText field={`couple.${side}`} label={`${who} name`}>{name}</CatalogText></h2>
          <svg className="bt-family__rule" viewBox="0 0 120 10" aria-hidden="true">
            <path d="M4 5 H48 M72 5 H116" />
            <path className="bt-family__rule-leaf" d="M60 5 C55 1 51 1 48 2 C50 5 55 6 60 5Z M60 5 C65 9 69 9 72 8 C70 5 65 4 60 5Z" />
          </svg>
          {father || mother ? <p className="bt-family__label"><CatalogText field={`couple.${side}-label`} label={`${who} family label`}>{label}</CatalogText></p> : null}
          {father ? <p className="bt-family__parent"><CatalogText field={`couple.${side}-father`} label={`${who} family`}>{father}</CatalogText></p> : null}
          {father && mother ? <p className="bt-family__amp">&amp;</p> : null}
          {mother ? <p className="bt-family__parent"><CatalogText field={`couple.${side}-mother`} label={`${who} family, continued`}>{mother}</CatalogText></p> : null}
        </div>
      </div>
    </article>
  )
}

function CoupleSprig({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`bt-couple__stem${flip ? ' bt-couple__stem--bottom' : ''}`}
      width="120"
      height="50"
      viewBox="0 0 120 50"
      aria-hidden="true"
    >
      <path className="bt-draw" pathLength="1" d="M60 4 V39" />
      <path className="bt-draw" pathLength="1" d="M60 39 C48 39 38 34 28 27" />
      <path className="bt-draw" pathLength="1" d="M60 39 C72 39 82 34 92 27" />
      <path className="bt-draw" pathLength="1" d="M44 36 C40 31 37 26 36 20 M76 36 C80 31 83 26 84 20" />
      <g className="bt-couple__stem-ornament">
        <g className="bt-couple__leaves">
          <path d="M60 19 C54 18 48 14 45 9 C51 10 57 13 60 19Z" />
          <path d="M60 19 C66 18 72 14 75 9 C69 10 63 13 60 19Z" />
        </g>
        <g className="bt-couple__leaves bt-couple__leaves--deep">
          <path d="M60 31 C52 30 44 25 39 18 C47 19 55 24 60 31Z" />
          <path d="M60 31 C68 30 76 25 81 18 C73 19 65 24 60 31Z" />
        </g>
        <path className="bt-couple__veins" d="M59 30 Q50 25 43 20 M61 30 Q70 25 77 20" />
        <g className="bt-divider__florets">
          <circle cx="28" cy="27" r="2.3" />
          <circle cx="24.8" cy="29.2" r="1.5" />
          <circle cx="36" cy="20" r="2" />
          <circle cx="92" cy="27" r="2.3" />
          <circle cx="95.2" cy="29.2" r="1.5" />
          <circle cx="84" cy="20" r="2" />
        </g>
        <circle className="bt-fill-gold" cx="60" cy="3.5" r="1.5" />
        <path className="bt-fill-gold" d="M60 36.8 L62.1 39 L60 41.2 L57.9 39Z" />
      </g>
    </svg>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const ref = useRef<HTMLElement>(null)
  const heading = data.heading ?? 'request the pleasure of your company at the Nikah of'
  const sectionId = useCatalogSection('couple')
  const brideCard = (
    <FamilyCard
      side="bride"
      name={couple.brideFullName}
      label={couple.brideParentLabel ?? 'Daughter of'}
      father={couple.brideFather}
      mother={couple.brideMother}
    />
  )
  const groomCard = (
    <FamilyCard
      side="groom"
      name={couple.groomFullName}
      label={couple.groomParentLabel ?? 'Son of'}
      father={couple.groomFather}
      mother={couple.groomMother}
    />
  )

  useGSAP(
    () => {
      if (ctx.reducedMotion) return

      gsap.from('.bt-couple__valance', {
        clipPath: 'inset(0 50% 0 50%)',
        opacity: 0,
        duration: 1.8,
        ease: EASE.expo,
        clearProps: 'clipPath',
        scrollTrigger: { trigger: '.bt-couple__valance', start: 'top 90%', once: true },
      })
      reveal('.bt-couple__intro > *', { trigger: '.bt-couple__intro', stagger: 0.12, delay: 0.3 })
      reveal('.bt-couple__heading .bt-word', { trigger: '.bt-couple__heading', stagger: 0.035, duration: 0.8 })

      gsap.utils.toArray<HTMLElement>('.bt-family').forEach((card) => {
        const st = { trigger: card, start: 'top 80%', once: true }
        gsap.from(card.querySelector('.bt-family__paper'), { opacity: 0, scale: 0.965, duration: 1.2, ease: EASE.out, scrollTrigger: st })
        gsap.from(card.querySelector('.bt-family__crest'), {
          clipPath: 'inset(100% 0 0 0)',
          duration: 1.4,
          delay: 0.25,
          ease: EASE.expo,
          clearProps: 'clipPath',
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.bt-family__corner'), {
          opacity: 0,
          filter: 'blur(8px)',
          scale: 0.85,
          duration: 1.3,
          delay: 0.5,
          stagger: 0.12,
          clearProps: 'filter',
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.bt-family__body > *'), {
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.9,
          stagger: 0.08,
          delay: 0.45,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
      })

      gsap.from('.bt-couple__join .bt-draw', {
        strokeDashoffset: 1,
        ease: 'none',
        stagger: 0.06,
        scrollTrigger: { trigger: '.bt-couple__join', start: 'top 86%', end: 'bottom 58%', scrub: 0.8 },
      })
      gsap.from('.bt-couple__stem-ornament', {
        opacity: 0,
        scale: 0.78,
        transformOrigin: '50% 50%',
        duration: 0.9,
        stagger: 0.12,
        ease: EASE.out,
        scrollTrigger: { trigger: '.bt-couple__join', start: 'top 80%', once: true },
      })
      reveal('.bt-couple__join-text > *', { trigger: '.bt-couple__join', stagger: 0.15, start: 'top 76%' })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="bt-section bt-couple" aria-label="Our families" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img className="bt-couple__valance" src={valance} alt="" width={900} height={367} loading="lazy" decoding="async" />

      <div className="bt-section__inner">
        <div className="bt-couple__intro">
          {data.bismillahEnglish ? <p className="bt-couple__bismillah">{data.bismillahEnglish}</p> : null}
          <p className="bt-eyebrow">Our families</p>
          {data.hosts ? <p className="bt-couple__hosts">{data.hosts}</p> : null}
        </div>
        <p className="bt-couple__heading">
          {sectionId ? <CatalogText field="couple.heading" label="Invitation line">{heading}</CatalogText> : <Words text={heading} />}
        </p>

        {data.brideFirst ? brideCard : groomCard}

        <div className="bt-couple__join">
          <CoupleSprig />
          <p className="bt-couple__join-text">
            <span className="bt-couple__mashallah bt-arabic" lang="ar" dir="rtl">
              {MASHALLAH}
            </span>
            <span className="bt-couple__with-row">
              <svg className="bt-couple__wing" viewBox="0 0 48 12" aria-hidden="true">
                <path className="bt-draw" pathLength="1" d="M2 6 H38" />
                <path className="bt-couple__leaves" d="M38 6 C32 2.5 27 2.5 24 4 C27 7 32 7.5 38 6Z" />
                <circle className="bt-fill-gold" cx="43" cy="6" r="1.4" />
              </svg>
              <span className="bt-couple__with bt-script">with</span>
              <svg className="bt-couple__wing bt-couple__wing--r" viewBox="0 0 48 12" aria-hidden="true">
                <path className="bt-draw" pathLength="1" d="M2 6 H38" />
                <path className="bt-couple__leaves" d="M38 6 C32 2.5 27 2.5 24 4 C27 7 32 7.5 38 6Z" />
                <circle className="bt-fill-gold" cx="43" cy="6" r="1.4" />
              </svg>
            </span>
          </p>
          <CoupleSprig flip />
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
    { sprite: 'olive-leaf', motion: 'fall', count: 5, size: [10, 16], opacity: [0.45, 0.75], zone: 'margins', color: 'linen' },
    { sprite: 'gypsophila', motion: 'twinkle', count: 4, size: [12, 18], opacity: [0.6, 0.9], zone: 'margins', color: 'petal' },
  ],
  Divider: CoupleDivider,
}

export default plugin

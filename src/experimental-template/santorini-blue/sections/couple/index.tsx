/* Couple — under a bougainvillea arch, the announcement, then two whitewashed family plaques.
   Each plaque is crowned by a cobalt dome crest carrying the first name in script, with a potted
   bougainvillea spilling from one corner (groom left, bride right).
   Animation: the arch blooms open from its keystone, heading words come into focus, each crest settles
   onto its plaque, the pot grows out of its corner, the olive join draws itself on. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import CoupleDivider from './Divider'
import archArt from '../../assets/generated/couple-bougainvillea-arch.webp'
import crestArt from '../../assets/generated/family-dome-crest.webp'
import cornerArt from '../../assets/generated/family-bougainvillea-corner.webp'
import './couple.css'

interface FamilyProps {
  side: 'groom' | 'bride'
  firstName: string
  fullName: string
  label: string
  father: string
  mother: string
}

function FamilyPlaque({ side, firstName, fullName, label, father, mother }: FamilyProps) {
  const who = side === 'groom' ? 'Groom' : 'Bride'
  return (
    <article className={`sb-family sb-family--${side}`}>
      <div className="sb-family__crest">
        <img src={crestArt} alt="" width={420} height={321} loading="lazy" decoding="async" />
        <p className="sb-family__first sb-script"><CatalogText field={`couple.${side}`} label={`${who} name`}>{firstName}</CatalogText></p>
      </div>
      {fullName !== firstName ? <h2 className="sb-family__name"><CatalogText field={`couple.${side}-full`} label={`${who} full name`}>{fullName}</CatalogText></h2> : null}
      {father || mother ? <p className="sb-family__label"><CatalogText field={`couple.${side}-label`} label={`${who} family label`}>{label}</CatalogText></p> : null}
      {father || mother ? (
        <p className="sb-family__parents">
          {father ? <span><CatalogText field={`couple.${side}-father`} label={`${who} family`}>{father}</CatalogText></span> : null}
          {father && mother ? <span className="sb-family__amp">&amp;</span> : null}
          {mother ? <span><CatalogText field={`couple.${side}-mother`} label={`${who} family, continued`}>{mother}</CatalogText></span> : null}
        </p>
      ) : null}
      <span className="sb-family__pot" aria-hidden="true">
        <img src={cornerArt} alt="" width={300} height={252} loading="lazy" decoding="async" />
      </span>
    </article>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const ref = useRef<HTMLElement>(null)
  const heading = data.heading ?? 'We joyfully announce the wedding of our children'
  const sectionId = useCatalogSection('couple')
  const groomCard = (
    <FamilyPlaque
      side="groom"
      firstName={couple.groomName}
      fullName={couple.groomFullName}
      label={couple.groomParentLabel ?? 'Son of'}
      father={couple.groomFather}
      mother={couple.groomMother}
    />
  )
  const brideCard = (
    <FamilyPlaque
      side="bride"
      firstName={couple.brideName}
      fullName={couple.brideFullName}
      label={couple.brideParentLabel ?? 'Daughter of'}
      father={couple.brideFather}
      mother={couple.brideMother}
    />
  )

  useGSAP(
    () => {
      if (ctx.reducedMotion) return

      gsap.from('.sb-couple__arch', {
        opacity: 0,
        scale: 0.86,
        filter: 'blur(10px)',
        transformOrigin: '50% 30%',
        duration: 1.6,
        ease: EASE.expo,
        clearProps: 'filter',
        scrollTrigger: { trigger: '.sb-couple__arch', start: 'top 86%', once: true },
      })
      reveal('.sb-couple .sb-eyebrow', { trigger: '.sb-couple__intro', delay: 0.3 })
      reveal('.sb-couple__heading .sb-word', { trigger: '.sb-couple__heading', stagger: 0.06, duration: 1, delay: 0.35 })

      gsap.utils.toArray<HTMLElement>('.sb-family').forEach((card) => {
        const st = { trigger: card, start: 'top 80%', once: true }
        const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: EASE.out } })
        tl.from(card, { opacity: 0, scale: 0.96, duration: 1.1, clearProps: 'transform' }, 0)
          .from(card.querySelector('.sb-family__crest'), { opacity: 0, scale: 0.8, filter: 'blur(8px)', duration: 1.2, ease: EASE.expo, clearProps: 'filter' }, 0.15)
          .from(card.querySelector('.sb-family__first'), { opacity: 0, letterSpacing: '0.3em', duration: 1.1 }, 0.6)
          .from(card.querySelectorAll('.sb-family__name, .sb-family__label, .sb-family__parents'), { opacity: 0, filter: 'blur(6px)', duration: 0.9, stagger: 0.12, clearProps: 'filter' }, 0.7)
          .from(card.querySelector('.sb-family__pot'), { opacity: 0, scale: 0.4, duration: 1.3, ease: 'back.out(1.4)' }, 0.9)
      })

      gsap.from('.sb-couple__join .sb-draw', {
        strokeDashoffset: 1,
        duration: 1.4,
        stagger: 0.1,
        ease: EASE.inOut,
        scrollTrigger: { trigger: '.sb-couple__join', start: 'top 88%', once: true },
      })
      reveal('.sb-couple__join-amp', { trigger: '.sb-couple__join', duration: 1, delay: 0.5, from: { scale: 0.6 } })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sb-section sb-couple" aria-label="Families" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img
        className="sb-couple__arch"
        src={archArt}
        alt=""
        width={760}
        height={353}
        loading="lazy"
        decoding="async"
      />
      <div className="sb-section__inner">
        <div className="sb-couple__intro">
          <p className="sb-eyebrow">With the blessings of our families</p>
          <p className="sb-couple__heading">
            {sectionId ? <CatalogText field="couple.heading" label="Invitation line">{heading}</CatalogText> : <Words text={heading} />}
          </p>
        </div>

        {data.brideFirst ? brideCard : groomCard}

        <div className="sb-couple__join" aria-hidden="true">
          <svg width="240" height="54" viewBox="0 0 240 54">
            <path className="sb-draw" pathLength="1" d="M8 30 C40 22 70 34 98 28" />
            <path className="sb-draw" pathLength="1" d="M30 27 C28 19 34 14 40 13 C40 20 36 25 30 27Z M56 29 C58 37 52 42 46 43 C46 36 50 31 56 29Z M74 29 C72 21 78 16 84 15 C84 22 80 27 74 29Z" />
            <path className="sb-draw" pathLength="1" d="M232 30 C200 22 170 34 142 28" />
            <path className="sb-draw" pathLength="1" d="M210 27 C212 19 206 14 200 13 C200 20 204 25 210 27Z M184 29 C182 37 188 42 194 43 C194 36 190 31 184 29Z M166 29 C168 21 162 16 156 15 C156 22 160 27 166 29Z" />
          </svg>
          <span className="sb-couple__join-amp sb-script">&amp;</span>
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
    { sprite: 'bract', motion: 'fall', count: 6, size: [11, 18], opacity: [0.45, 0.8], zone: 'margins', color: 'dawn' },
    { sprite: 'olive-leaf', motion: 'drift', count: 4, size: [10, 16], opacity: [0.35, 0.6], zone: 'margins', color: 'olive' },
  ],
  Divider: CoupleDivider,
}

export default plugin

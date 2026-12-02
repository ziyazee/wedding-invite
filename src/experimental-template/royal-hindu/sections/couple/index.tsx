/* Couple — "Shubh Parinay": the lagna patrika of two houses under a Banarasi kinkhwab valance.
   Each family sits on a silk-ivory card with a double hashiya border, crowned by a Purna Kalash crest,
   with padma sprays in all four corners. Between the houses a silk thread draws down to the
   gathbandhan knot and the Rigveda wedding verse, then on to the second house.
   Depth: valance and knot run slightly ahead of the page, the mandala watermark lags behind.
   Animation: valance unfurls from the rod, cards open from their top edge, the thread draws on. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import CoupleDivider from './Divider'
import valanceSrc from '../../assets/generated/couple-kinkhwab-valance.webp'
import crestSrc from '../../assets/generated/family-kalash-crest.webp'
import cornerSrc from '../../assets/generated/family-padma-corner.webp'
import knotSrc from '../../assets/generated/couple-gathbandhan-knot.webp'
import './couple.css'

interface FamilyProps {
  name: string
  label: string
  mother: string
  father: string
  place?: string
  side: 'groom' | 'bride'
}

const CORNERS = ['tl', 'tr', 'bl', 'br'] as const

function Family({ name, label, mother, father, place, side }: FamilyProps) {
  const who = side === 'groom' ? 'Groom' : 'Bride'
  return (
    <article className={`rh-family rh-family--${side}`}>
      <img className="rh-family__crest" src={crestSrc} alt="" width={640} height={249} loading="lazy" decoding="async" />
      {CORNERS.map((c) => (
        <img key={c} className={`rh-family__corner rh-family__corner--${c}`} src={cornerSrc} alt="" width={360} height={355} loading="lazy" decoding="async" />
      ))}
      <h2 className="rh-family__name"><CatalogText field={`couple.${side}`} label={`${who} name`}>{name}</CatalogText></h2>
      {father || mother ? <p className="rh-family__label"><CatalogText field={`couple.${side}-label`} label={`${who} family label`}>{label}</CatalogText></p> : null}
      {mother ? <p className="rh-family__parent"><CatalogText field={`couple.${side}-mother`} label={`${who} family, continued`}>{mother}</CatalogText></p> : null}
      {father && mother ? <p className="rh-family__amp">&amp;</p> : null}
      {father ? <p className="rh-family__parent"><CatalogText field={`couple.${side}-father`} label={`${who} family`}>{father}</CatalogText></p> : null}
      {place ? <p className="rh-family__place">{place}</p> : null}
    </article>
  )
}

/** A 16-petal padma mandala, drawn once as a faint watermark behind the cards. */
function Mandala() {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5)
  return (
    <div className="rh-couple__mandala rh-depth" data-depth="0.14" aria-hidden="true">
      <svg viewBox="-100 -100 200 200">
        <circle r="96" />
        <circle r="88" />
        <circle r="30" />
        <circle r="12" />
        {petals.map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 -30 C10 -46 10 -68 0 -86 C-10 -68 -10 -46 0 -30Z" />
            <path d="M0 -38 C4 -50 4 -62 0 -74 C-4 -62 -4 -50 0 -38Z" />
          </g>
        ))}
        {petals.map((a) => (
          <path key={`s${a}`} transform={`rotate(${a + 11.25})`} d="M0 -14 C5 -20 5 -25 0 -29 C-5 -25 -5 -20 0 -14Z" />
        ))}
      </svg>
    </div>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const ref = useRef<HTMLElement>(null)
  useDepthParallax(ref, ctx.reducedMotion)
  const heading = data.heading ?? 'With the blessings of our elders, we invite you to the wedding of'
  const sectionId = useCatalogSection('couple')
  const groomCard = (
    <Family
      side="groom"
      name={couple.groomFullName}
      label={couple.groomParentLabel ?? 'Son of'}
      mother={couple.groomMother}
      father={couple.groomFather}
      place={couple.groomPlace}
    />
  )
  const brideCard = (
    <Family
      side="bride"
      name={couple.brideFullName}
      label={couple.brideParentLabel ?? 'Daughter of'}
      mother={couple.brideMother}
      father={couple.brideFather}
      place={couple.bridePlace}
    />
  )

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.fromTo(
        '.rh-couple__valance',
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: EASE.expo, clearProps: 'clipPath', scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } },
      )
      reveal('.rh-couple__eyebrow > *', { trigger: '.rh-couple__eyebrow', stagger: 0.15 })
      reveal('.rh-couple__heading .rh-word', { trigger: '.rh-couple__heading', stagger: 0.03, duration: 0.8 })
      gsap.from('.rh-couple__mandala svg', { opacity: 0, rotate: -30, scale: 0.85, duration: 2.4, ease: EASE.out, scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } })

      gsap.utils.toArray<HTMLElement>('.rh-family').forEach((card) => {
        const st = { trigger: card, start: 'top 84%', once: true }
        gsap.fromTo(card, { clipPath: 'inset(-120px -20px 100% -20px)' }, { clipPath: 'inset(-120px -20px 0% -20px)', duration: 1.3, ease: EASE.expo, clearProps: 'clipPath', scrollTrigger: st })
        gsap.from(card.querySelector('.rh-family__crest'), { opacity: 0, scale: 0.7, transformOrigin: '50% 100%', duration: 1.1, delay: 0.3, ease: 'back.out(1.6)', scrollTrigger: st })
        gsap.from(card.querySelectorAll('.rh-family__corner'), { opacity: 0, filter: 'blur(8px)', duration: 1, delay: 0.55, stagger: 0.08, ease: EASE.out, clearProps: 'filter', scrollTrigger: st })
        gsap.from(card.querySelectorAll('.rh-family__name, .rh-family__label, .rh-family__parent, .rh-family__amp, .rh-family__place'), {
          opacity: 0, filter: 'blur(6px)', duration: 0.8, stagger: 0.07, delay: 0.5, ease: EASE.out, clearProps: 'filter', scrollTrigger: st,
        })
      })

      drawOn('.rh-couple__thread:not(.rh-couple__thread--out) .rh-draw', { trigger: '.rh-couple__bond', start: 'top 85%', stagger: 0.12, duration: 1.4 })
      drawOn('.rh-couple__thread--out .rh-draw', { trigger: '.rh-couple__thread--out', start: 'top 92%', stagger: 0.12, duration: 1.2 })
      gsap.from('.rh-couple__knot img', { opacity: 0, scale: 0.6, rotate: -6, duration: 1.4, delay: 0.4, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.rh-couple__bond', start: 'top 80%', once: true } })
      reveal('.rh-couple__verse > *', { trigger: '.rh-couple__verse', stagger: 0.18, duration: 1.1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="rh-section rh-couple" aria-label="Families" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img className="rh-couple__valance rh-depth" data-depth="-0.04" src={valanceSrc} alt="" width={1200} height={342} decoding="async" />
      <Mandala />
      <div className="rh-section__inner">
        <p className="rh-couple__eyebrow">
          <span className="rh-deva" lang="hi">शुभ परिणय</span>
          <span className="rh-couple__eyebrow-en">The Wedding of Two Houses</span>
        </p>
        <p className="rh-couple__heading">
          {sectionId ? <CatalogText field="couple.heading" label="Invitation line">{heading}</CatalogText> : <Words text={heading} />}
        </p>

        {data.brideFirst ? brideCard : groomCard}

        <div className="rh-couple__bond">
          <svg className="rh-couple__thread" viewBox="0 0 120 64" width="120" height="64" aria-hidden="true">
            <path className="rh-draw" pathLength="1" d="M30 0 C30 26 52 34 58 64" />
            <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M90 0 C90 26 68 34 62 64" />
            <circle className="rh-fill-gold" cx="30" cy="2" r="2" />
            <circle className="rh-fill-sindoor" cx="90" cy="2" r="2" />
          </svg>
          <div className="rh-couple__knot rh-depth" data-depth="-0.05">
            <img src={knotSrc} alt="" width={720} height={269} loading="lazy" decoding="async" />
          </div>
          <div className="rh-couple__verse">
            <p className="rh-couple__shloka rh-deva" lang="sa">समञ्जन्तु विश्वे देवाः समापो हृदयानि नौ ।</p>
            <p className="rh-couple__gloss">May all divine blessings unite our two hearts, serene and inseparable as mingling waters.</p>
            <p className="rh-couple__cite">Rigveda 10.85.47</p>
          </div>
          <svg className="rh-couple__thread rh-couple__thread--out" viewBox="0 0 120 48" width="120" height="48" aria-hidden="true">
            <path className="rh-draw" pathLength="1" d="M58 0 C54 22 36 28 34 48" />
            <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M62 0 C66 22 84 28 86 48" />
            <path className="rh-draw" pathLength="1" d="M60 6 L63 10 L60 14 L57 10 Z" />
          </svg>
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
    { sprite: 'padma-petal', motion: 'fall', count: 6, size: [12, 20], opacity: [0.35, 0.65], zone: 'margins', color: 'lotus' },
    { sprite: 'mogra-bud', motion: 'drift', count: 4, size: [10, 16], opacity: [0.45, 0.8], zone: 'full', color: 'goldDim' },
  ],
  Divider: CoupleDivider,
}

export default plugin

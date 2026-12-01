/* Couple — "Two Houses": the families under a kasavu valance. Animation: the valance parts from its
   centre, each family card opens like teak window shutters, the mukhappu crest settles on top,
   the mulla garlands unfurl down both sides, and the khatam between the houses draws on.
   Depth: a khatam lattice lags far behind; crests and garlands run slightly ahead of the page. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CoupleDivider from './Divider'
import valanceSrc from '../../assets/generated/couple-kasavu-valance.webp'
import crestSrc from '../../assets/generated/family-mukhappu-crest.webp'
import cornerSrc from '../../assets/generated/family-mulla-corner.webp'
import './couple.css'

interface FamilyProps {
  label: string
  father: string
  mother: string
  name: string
  place?: string
  side: 'groom' | 'bride'
}

function Family({ label, father, mother, name, place, side }: FamilyProps) {
  return (
    <div className={`kn-family kn-family--${side}`}>
      <img className="kn-family__crest kn-depth" data-depth="-0.04" src={crestSrc} alt="" width={720} height={370} loading="lazy" decoding="async" />
      <img className="kn-family__corner kn-family__corner--l kn-depth" data-depth="-0.02" src={cornerSrc} alt="" width={400} height={509} loading="lazy" decoding="async" />
      <img className="kn-family__corner kn-family__corner--r kn-depth" data-depth="-0.02" src={cornerSrc} alt="" width={400} height={509} loading="lazy" decoding="async" />
      <p className="kn-family__label">{label}</p>
      <p className="kn-family__parent">{father}</p>
      <p className="kn-family__amp">&amp;</p>
      <p className="kn-family__parent">{mother}</p>
      <h2 className="kn-family__name">{name}</h2>
      {place ? <p className="kn-family__place">{place}</p> : null}
    </div>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const ref = useRef<HTMLElement>(null)
  useDepthParallax(ref, ctx.reducedMotion)
  const heading = data.heading ?? 'With the blessings of Almighty Allah and the prayers of our elders, we invite you to the nikah of'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.kn-couple__valance', { clipPath: 'inset(0 50% 0 50%)', opacity: 0, duration: 1.6, ease: EASE.expo })
      reveal('.kn-couple__title', { trigger: '.kn-couple__title' })
      reveal('.kn-couple__heading .kn-word', { trigger: '.kn-couple__heading', stagger: 0.04, duration: 0.8 })

      gsap.utils.toArray<HTMLElement>('.kn-family').forEach((card) => {
        const st = { trigger: card, start: 'top 82%', once: true }
        // Casement shutters opening from the centre line.
        gsap.from(card, { clipPath: 'inset(0 50% 0 50%)', duration: 1.3, ease: EASE.expo, scrollTrigger: st })
        gsap.from(card.querySelector('.kn-family__crest'), { opacity: 0, scale: 0.88, duration: 1, delay: 0.5, ease: EASE.out, scrollTrigger: st })
        // Garlands unfurl downward from their rosettes.
        gsap.from(card.querySelectorAll('.kn-family__corner'), { clipPath: 'inset(0 0 100% 0)', duration: 1.6, delay: 0.6, stagger: 0.15, ease: EASE.out, scrollTrigger: st })
        gsap.from(card.querySelectorAll('.kn-family__label, .kn-family__parent, .kn-family__amp, .kn-family__name, .kn-family__place'), {
          opacity: 0, duration: 0.9, stagger: 0.07, delay: 0.7, ease: EASE.out, scrollTrigger: st,
        })
      })

      gsap.from('.kn-couple__khatam .kn-draw', {
        strokeDashoffset: 1, duration: 1.5, stagger: 0.08, ease: EASE.inOut,
        scrollTrigger: { trigger: '.kn-couple__khatam', start: 'top 88%', once: true },
      })
      // Arabic arrives whole.
      reveal('.kn-couple__mashaallah', { trigger: '.kn-couple__khatam', duration: 1.1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="kn-section kn-couple" aria-label="Families">
      <div className="kn-couple__lattice kn-depth" data-depth="0.09" aria-hidden="true" />
      <img className="kn-couple__valance" src={valanceSrc} alt="" width={1100} height={431} decoding="async" />
      <div className="kn-section__inner">
        <h2 className="kn-couple__title">Two Houses</h2>
        <p className="kn-couple__heading">
          <Words text={heading} />
        </p>

        <Family
          side="groom"
          label={couple.groomParentLabel ?? 'Son of'}
          father={couple.groomFather}
          mother={couple.groomMother}
          name={couple.groomFullName}
          place={couple.groomPlace}
        />

        <div className="kn-couple__khatam" aria-hidden="true">
          <svg viewBox="0 0 240 44" width="240" height="44">
            <path className="kn-draw" pathLength="1" d="M0 22 H92" />
            <path className="kn-draw" pathLength="1" d="M148 22 H240" />
            <path className="kn-draw" pathLength="1" d="M120 3 L127 15 L139 22 L127 29 L120 41 L113 29 L101 22 L113 15 Z" />
            <path className="kn-draw" pathLength="1" d="M120 12 L124 18 L130 22 L124 26 L120 32 L116 26 L110 22 L116 18 Z" />
          </svg>
          <span className="kn-couple__mashaallah" dir="rtl" lang="ar">ما شاء الله</span>
        </div>

        <Family
          side="bride"
          label={couple.brideParentLabel ?? 'Daughter of'}
          father={couple.brideFather}
          mother={couple.brideMother}
          name={couple.brideFullName}
          place={couple.bridePlace}
        />
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'couple',
  Component: Couple,
  particles: [
    { sprite: 'mulla', motion: 'fall', count: 6, size: [12, 18], opacity: [0.45, 0.8], zone: 'margins', color: 'mulla' },
    { sprite: 'khatam', motion: 'twinkle', count: 4, size: [10, 16], opacity: [0.15, 0.4], zone: 'margins', color: 'goldBright' },
  ],
  Divider: CoupleDivider,
}

export default plugin

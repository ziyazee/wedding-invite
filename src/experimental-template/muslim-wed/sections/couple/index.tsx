/* Couple — the two families beneath a silk valance. Each family sits on a marble card crowned by a
   gold-rimmed cartouche carrying that side's initial, with rose-and-scroll corners.
   Animation: the valance lowers (clip from the top), heading words focus-pull in, each crest settles,
   the card opens from its centre, corners bloom from their own corner, the laurel join draws. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CoupleDivider from './Divider'
import valanceSrc from '../../assets/generated/couple-unwan-valance.webp'
import crestSrc from '../../assets/generated/family-marble-crest.webp'
import cornerSrc from '../../assets/generated/family-pietra-corner.webp'
import './couple.css'

interface FamilyProps {
  side: 'groom' | 'bride'
  label: string
  father: string
  mother: string
  name: string
}

function FamilyCard({ side, label, father, mother, name }: FamilyProps) {
  return (
    <article className={`mw-family mw-family--${side} mw-panel`}>
      <div className="mw-family__crest" aria-hidden="true">
        <img src={crestSrc} alt="" width={640} height={289} loading="lazy" decoding="async" />
        <span className="mw-family__initial">{name.charAt(0)}</span>
      </div>
      <img className="mw-family__corner mw-family__corner--tl" src={cornerSrc} alt="" aria-hidden="true" loading="lazy" />
      <img className="mw-family__corner mw-family__corner--br" src={cornerSrc} alt="" aria-hidden="true" loading="lazy" />
      <div className="mw-family__text">
        <h2 className="mw-family__name">{name}</h2>
        <p className="mw-family__label">{label}</p>
        <p className="mw-family__parent">{father}</p>
        <p className="mw-family__amp">&amp;</p>
        <p className="mw-family__parent">{mother}</p>
      </div>
    </article>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const ref = useRef<HTMLElement>(null)
  const heading = data.heading ?? 'Together with their families, request the honour of your presence at the wedding of'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.mw-couple__valance', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.8,
        ease: EASE.inOut,
        scrollTrigger: { trigger: '.mw-couple__valance', start: 'top 92%', once: true },
      })
      reveal('.mw-couple .mw-eyebrow', { trigger: '.mw-couple .mw-eyebrow' })
      reveal('.mw-couple__heading .mw-word', { trigger: '.mw-couple__heading', stagger: 0.04, duration: 0.9 })

      gsap.utils.toArray<HTMLElement>('.mw-family').forEach((card) => {
        const st = { trigger: card, start: 'top 84%', once: true }
        const tl = gsap.timeline({ defaults: { ease: EASE.out }, scrollTrigger: st })
        tl.from(card, { clipPath: 'inset(0 50% 0 50%)', opacity: 0, duration: 1.3, ease: EASE.expo })
          .from(card.querySelector('.mw-family__crest'), { opacity: 0, scale: 0.86, filter: 'blur(8px)', duration: 1.1, clearProps: 'filter' }, 0.2)
          .from(card.querySelectorAll('.mw-family__corner'), { opacity: 0, filter: 'blur(6px)', duration: 1.2, stagger: 0.15, clearProps: 'filter' }, 0.45)
          .from(card.querySelectorAll('.mw-family__text > *'), {
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.9,
            stagger: 0.08,
            clearProps: 'filter',
          }, 0.55)
      })

      drawOn('.mw-couple__join .mw-draw', { trigger: '.mw-couple__join', stagger: 0.08, duration: 1.2 })
      reveal('.mw-couple__join-amp', { trigger: '.mw-couple__join', delay: 0.5, duration: 0.9 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="mw-section mw-couple" aria-label="Families">
      <img className="mw-couple__valance" src={valanceSrc} alt="" aria-hidden="true" width={900} height={280} />
      <div className="mw-section__inner">
        <p className="mw-eyebrow">The families</p>
        <p className="mw-couple__heading">
          <Words text={heading} />
        </p>

        <FamilyCard
          side="groom"
          label={couple.groomParentLabel ?? 'Son of'}
          father={couple.groomFather}
          mother={couple.groomMother}
          name={couple.groomFullName}
        />

        {/* two laurel sprigs meeting at an ampersand, a pearl either side */}
        <div className="mw-couple__join" aria-hidden="true">
          <svg width="120" height="28" viewBox="0 0 120 28">
            <path className="mw-draw" pathLength="1" d="M4 14 H40 C44 14 46 10 50 9" />
            <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 14 C22 10 18 8 14 9 C17 12 21 14 24 14Z M34 14 C32 18 28 20 24 19 C27 16 31 14 34 14Z" />
            <path className="mw-draw" pathLength="1" d="M116 14 H80 C76 14 74 10 70 9" />
            <path className="mw-draw mw-draw--fine" pathLength="1" d="M96 14 C98 10 102 8 106 9 C103 12 99 14 96 14Z M86 14 C88 18 92 20 96 19 C93 16 89 14 86 14Z" />
          </svg>
          <span className="mw-couple__join-amp">&amp;</span>
        </div>

        <FamilyCard
          side="bride"
          label={couple.brideParentLabel ?? 'Daughter of'}
          father={couple.brideFather}
          mother={couple.brideMother}
          name={couple.brideFullName}
        />
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'couple',
  Component: Couple,
  particles: [
    { sprite: 'gulab', motion: 'fall', count: 5, size: [12, 18], opacity: [0.45, 0.8], zone: 'margins', color: 'pearl' },
    { sprite: 'mogra', motion: 'drift', count: 4, size: [8, 12], opacity: [0.4, 0.75], zone: 'margins', color: 'pearl' },
    { sprite: 'mukaish', motion: 'twinkle', count: 4, size: [7, 11], opacity: [0.25, 0.7], zone: 'margins', color: 'goldBright' },
  ],
  Divider: CoupleDivider,
}

export default plugin

/* Couple — a quilted-silk valance with a swan cameo hangs over the top edge; below it two family cards
   (ivory panels with a lace stitch, a swan-and-forget-me-not crest perched on the top edge, mirrored lace
   corners) are tied together by a silk ribbon bow with a pearl heart charm.
   Animation: the valance drops into place, each crest settles onto its card, corners and text focus-pull
   in, the ribbon draws itself and the heart charm lands last. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CoupleDivider from './Divider'
import valance from '../../assets/generated/valance-swans.webp'
import crest from '../../assets/generated/family-crest.webp'
import corner from '../../assets/generated/family-corner.webp'
import './couple.css'

/** One family. The card grows with its content: a CSS panel, four mirrored lace corners,
    a stitched inner border and the swan crest on the top edge. */
function Family({ label, father, mother, name }: { label: string; father: string; mother: string; name: string }) {
  return (
    <div className="sw-family">
      <img className="sw-family__crest" src={crest} alt="" loading="lazy" decoding="async" />
      {(['tl', 'tr', 'bl', 'br'] as const).map((pos) => (
        <img key={pos} className={`sw-family__corner sw-family__corner--${pos}`} src={corner} alt="" loading="lazy" decoding="async" />
      ))}
      <span className="sw-family__stitch" aria-hidden="true" />
      <div className="sw-family__body">
        <p className="sw-family__label">{label}</p>
        <p className="sw-family__parent">{father}</p>
        <p className="sw-family__amp">&amp;</p>
        <p className="sw-family__parent">{mother}</p>
        <span className="sw-family__rule" aria-hidden="true" />
        <h2 className="sw-family__name">{name}</h2>
      </div>
    </div>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const ref = useRef<HTMLElement>(null)
  const heading =
    data.heading ?? 'Together with their families, request the pleasure of your company at the wedding of'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      // valance: unfurls from the top edge
      gsap.from('.sw-couple__valance', {
        clipPath: 'inset(0 0 100% 0)',
        opacity: 0,
        duration: 1.8,
        ease: EASE.expo,
        clearProps: 'clipPath',
        scrollTrigger: { trigger: '.sw-couple', start: 'top 85%', once: true },
      })
      reveal('.sw-couple .sw-eyebrow', { trigger: '.sw-couple .sw-eyebrow' })
      reveal('.sw-couple__heading .sw-word', { trigger: '.sw-couple__heading', stagger: 0.045, duration: 0.9 })

      gsap.utils.toArray<HTMLElement>('.sw-family').forEach((card) => {
        const st = { trigger: card, start: 'top 82%', once: true }
        gsap.from(card, { opacity: 0, scale: 0.97, duration: 1.2, ease: EASE.out, scrollTrigger: st })
        gsap.from(card.querySelector('.sw-family__crest'), {
          opacity: 0,
          scale: 0.84,
          transformOrigin: '50% 100%',
          duration: 1.5,
          ease: EASE.expo,
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.sw-family__corner'), {
          opacity: 0,
          filter: 'blur(8px)',
          duration: 1.4,
          stagger: 0.12,
          delay: 0.2,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
        gsap.from(card.querySelector('.sw-family__stitch'), { opacity: 0, duration: 1.6, delay: 0.3, ease: EASE.out, scrollTrigger: st })
        gsap.from(card.querySelectorAll('.sw-family__label, .sw-family__parent, .sw-family__amp, .sw-family__rule, .sw-family__name'), {
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.9,
          stagger: 0.08,
          delay: 0.35,
          ease: EASE.out,
          clearProps: 'filter',
          scrollTrigger: st,
        })
      })

      drawOn('.sw-couple__ribbon .sw-draw', { trigger: '.sw-couple__ribbon', stagger: 0.14, duration: 1.4 })
      gsap.from('.sw-couple__charm', {
        opacity: 0,
        scale: 0.5,
        transformOrigin: '50% 0%',
        duration: 1,
        delay: 1.1,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: '.sw-couple__ribbon', start: 'top 88%', once: true },
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sw-section sw-couple" aria-label="Families">
      <img className="sw-couple__valance" src={valance} alt="" loading="lazy" decoding="async" />
      <div className="sw-section__inner">
        <p className="sw-eyebrow">With love</p>
        <p className="sw-couple__heading">
          <Words text={heading} />
        </p>

        <Family
          label={couple.groomParentLabel ?? 'Son of'}
          father={couple.groomFather}
          mother={couple.groomMother}
          name={couple.groomFullName}
        />

        {/* the tie between the two families: a silk ribbon in a bow, a pearl heart on its tail */}
        <svg className="sw-couple__ribbon" viewBox="0 0 80 120" aria-hidden="true">
          <path className="sw-draw sw-draw--blue" pathLength="1" d="M40 0 V54" />
          <path className="sw-draw sw-draw--blue" pathLength="1" d="M40 60 C26 44 8 46 10 58 C12 70 30 68 40 60Z" />
          <path className="sw-draw sw-draw--blue" pathLength="1" d="M40 60 C54 44 72 46 70 58 C68 70 50 68 40 60Z" />
          <path className="sw-draw" pathLength="1" d="M36 56 H44 V64 H36Z" />
          <path className="sw-draw sw-draw--blue" pathLength="1" d="M38 64 C34 78 30 90 22 106 L28 104 L32 108 C38 94 40 80 40 66" />
          <path className="sw-draw sw-draw--blue" pathLength="1" d="M42 64 C46 78 50 90 58 106 L52 104 L48 108 C42 94 40 80 40 66" />
          <g className="sw-couple__charm">
            <path className="sw-fill-pearl" d="M40 92 C34 86 34 79 40 81 C46 79 46 86 40 92Z" />
          </g>
        </svg>

        <Family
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
    { sprite: 'forgetmenot', motion: 'fall', count: 6, size: [12, 18], opacity: [0.5, 0.85], zone: 'margins', color: 'mist' },
    { sprite: 'pearl', motion: 'float', count: 4, size: [7, 11], opacity: [0.5, 0.9], zone: 'margins', color: 'pearl' },
  ],
  Divider: CoupleDivider,
}

export default plugin

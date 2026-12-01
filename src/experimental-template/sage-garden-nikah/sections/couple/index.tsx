/* Couple — under a cusped stucco and orchid valance, the Bismillah (once, top-centre), the hosts'
   request, then two content-flexible lineage cards joined by a sage wax seal.
   Each card is a CSS limestone panel; the archway crest perches on its top edge and one olive-orchid
   corner is mirrored into all four corners, so any name length fits.
   Animation: the valance opens from the centre, Bismillah settles as one block, cards set in while their
   crest unveils sideways and corners bloom from their own corner; the seal presses in with a turn. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { Arabic, khatamPath } from '../ornaments'
import valanceSrc from '../../assets/generated/couple-arch-valance.webp'
import crestSrc from '../../assets/generated/family-crest.webp'
import cornerSrc from '../../assets/generated/family-corner.webp'
import './couple.css'

const CORNERS = ['tl', 'tr', 'bl', 'br'] as const

interface FamilyProps {
  name: string
  label: string
  father: string
  mother: string
}

function Family({ name, label, father, mother }: FamilyProps) {
  return (
    <article className="sgn-family">
      <img className="sgn-family__crest" src={crestSrc} alt="" width={516} height={250} loading="lazy" decoding="async" />
      {CORNERS.map((c) => (
        <span key={c} className={`sgn-family__corner sgn-family__corner--${c}`} aria-hidden="true">
          <img src={cornerSrc} alt="" width={257} height={277} loading="lazy" decoding="async" />
        </span>
      ))}
      <div className="sgn-family__body">
        <h2 className="sgn-family__name">{name}</h2>
        <svg className="sgn-family__rule" width="132" height="12" viewBox="0 0 132 12" aria-hidden="true">
          <path d="M2 6 H54 M78 6 H130" />
          <path d={khatamPath(5.5, 66, 6)} />
        </svg>
        <p className="sgn-family__label">{label}</p>
        <p className="sgn-family__parent">{father}</p>
        <p className="sgn-family__amp">&amp;</p>
        <p className="sgn-family__parent">{mother}</p>
      </div>
    </article>
  )
}

function WaxSeal() {
  return (
    <div className="sgn-couple__join" aria-hidden="true">
      <i className="sgn-couple__thread" />
      <svg className="sgn-couple__seal" viewBox="0 0 100 100">
        <path
          className="sgn-couple__wax"
          d="M50 4 C58 4 62 9 69 9 C77 10 80 17 86 21 C92 27 90 34 94 41 C97 49 93 55 94 62 C94 71 87 74 83 81 C77 88 70 86 63 92 C56 96 49 93 42 95 C33 96 29 90 22 86 C14 81 14 74 9 67 C5 59 8 52 6 45 C5 36 11 32 14 25 C19 17 26 17 33 11 C39 6 44 4 50 4Z"
        />
        <circle className="sgn-couple__wax-ring" cx="50" cy="50" r="33" />
        <path className="sgn-couple__wax-emboss" d={khatamPath(26, 50, 50)} />
        <circle className="sgn-couple__wax-ring" cx="50" cy="50" r="13" />
        <text className="sgn-couple__wax-text" x="50" y="55.5" textAnchor="middle">
          &amp;
        </text>
      </svg>
      <i className="sgn-couple__thread" />
    </div>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple, bismillah } = data
  const ref = useRef<HTMLElement>(null)
  const heading = data.heading ?? 'Together with their families, request the honour of your presence at the Nikkah of'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.sgn-couple__valance', {
        clipPath: 'inset(0 50% 0 50%)',
        opacity: 0,
        duration: 1.8,
        ease: EASE.expo,
        clearProps: 'clipPath',
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      })
      reveal('.sgn-couple__bismillah', { trigger: '.sgn-couple__bismillah', duration: 1.6, delay: 0.3 })
      reveal('.sgn-couple__bismillah-en', { trigger: '.sgn-couple__bismillah', delay: 0.6 })
      reveal('.sgn-couple__heading .sgn-word', { trigger: '.sgn-couple__heading', stagger: 0.035, duration: 0.9 })

      gsap.utils.toArray<HTMLElement>('.sgn-family').forEach((card) => {
        const st = { trigger: card, start: 'top 82%', once: true }
        gsap.from(card, { opacity: 0, scale: 0.96, duration: 1.2, ease: EASE.out, scrollTrigger: st })
        gsap.from(card.querySelector('.sgn-family__crest'), {
          opacity: 0,
          clipPath: 'inset(0 50% 0 50%)',
          duration: 1.4,
          delay: 0.2,
          ease: EASE.expo,
          clearProps: 'clipPath',
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.sgn-family__corner'), {
          opacity: 0,
          scale: 0.4,
          duration: 1.1,
          stagger: 0.08,
          delay: 0.35,
          ease: 'back.out(1.6)',
          scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.sgn-family__body > *'), {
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

      const joinSt = { trigger: '.sgn-couple__join', start: 'top 86%', once: true }
      gsap.from('.sgn-couple__thread', { scaleY: 0, duration: 1, ease: EASE.inOut, stagger: 0.25, scrollTrigger: joinSt })
      gsap.from('.sgn-couple__seal', { opacity: 0, scale: 1.6, rotation: -60, duration: 1.1, delay: 0.35, ease: 'back.out(1.4)', scrollTrigger: joinSt })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sgn-section sgn-couple" aria-label="The families">
      <img className="sgn-couple__valance" src={valanceSrc} alt="" width={1034} height={378} loading="lazy" decoding="async" />
      <div className="sgn-section__inner">
        {bismillah ? (
          <>
            <Arabic text={bismillah.arabic} className="sgn-couple__bismillah" />
            <p className="sgn-couple__bismillah-en">{bismillah.translation}</p>
          </>
        ) : null}
        <p className="sgn-couple__heading">
          <Words text={heading} />
        </p>

        <Family
          name={couple.brideFullName}
          label={couple.brideParentLabel ?? 'Daughter of'}
          father={couple.brideFather}
          mother={couple.brideMother}
        />
        <WaxSeal />
        <Family
          name={couple.groomFullName}
          label={couple.groomParentLabel ?? 'Son of'}
          father={couple.groomFather}
          mother={couple.groomMother}
        />
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'couple',
  Component: Couple,
  particles: [
    { sprite: 'gypsophila', motion: 'drift', count: 5, size: [18, 26], opacity: [0.5, 0.85], zone: 'margins', color: 'jasmine' },
    { sprite: 'jasmine', motion: 'fall', count: 5, size: [11, 16], opacity: [0.6, 0.9], zone: 'margins', color: 'jasmine' },
    { sprite: 'gilt-mote', motion: 'twinkle', count: 5, size: [8, 12], opacity: [0.25, 0.65], zone: 'full', color: 'goldBright' },
  ],
}

export default plugin

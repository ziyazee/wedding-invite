/* Couple — "Two families, one light". Seven pierced brass lanterns hang over the room; the Bismillah
   sits beneath them once, as live Amiri text. Each family is a content-driven panel with a carved
   teak lattice crest on its top edge and mirrored girih corners at its feet. Between the two houses a
   girih knot (two 8-point stars woven into one) is drawn on, with the gold mahr drop hanging from it.
   Animation: the lantern row lowers into place and sways on its rail while each lantern flickers;
   cards breathe open, crests settle, corners grow from their corner, the knot draws itself. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, Words, EASE, createRng } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import CoupleDivider from './Divider'
import valanceSrc from '../../assets/generated/couple-lantern-valance.webp'
import crestSrc from '../../assets/generated/family-lattice-crest.webp'
import cornerSrc from '../../assets/generated/family-girih-corner.webp'
import './couple.css'

/** Lantern glass centres in the valance artwork, as fractions of its width/height. */
const LANTERNS: Array<[number, number, number]> = [
  [0.093, 0.73, 0.8],
  [0.217, 0.65, 0.85],
  [0.347, 0.65, 0.85],
  [0.496, 0.68, 1.15],
  [0.645, 0.65, 0.85],
  [0.778, 0.64, 0.85],
  [0.906, 0.73, 0.8],
]

/** Path for an 8-point star made of two squares, centred at (cx, cy) with outer radius r. */
function octagram(cx: number, cy: number, r: number): string {
  const inner = (r * Math.cos(Math.PI / 4)) / Math.cos(Math.PI / 8)
  const pts: string[] = []
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 8
    const rad = i % 2 === 0 ? r : inner
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)} ${(cy + rad * Math.sin(a)).toFixed(2)}`)
  }
  return `M${pts.join(' L')} Z`
}

interface FamilyProps {
  label: string
  father: string
  mother: string
  name: string
  side: 'bride' | 'groom'
}

function Family({ label, father, mother, name, side }: FamilyProps) {
  return (
    <div className={`ep-family ep-family--${side}`}>
      <img className="ep-family__crest" src={crestSrc} alt="" width={720} height={172} loading="lazy" decoding="async" />
      <img className="ep-family__corner ep-family__corner--l" src={cornerSrc} alt="" width={360} height={387} loading="lazy" decoding="async" />
      <img className="ep-family__corner ep-family__corner--r" src={cornerSrc} alt="" width={360} height={387} loading="lazy" decoding="async" />
      <p className="ep-family__label">{label}</p>
      <p className="ep-family__parent">{father}</p>
      <p className="ep-family__amp">&amp;</p>
      <p className="ep-family__parent">{mother}</p>
      <svg className="ep-family__rule" width="132" height="14" viewBox="0 0 132 14" aria-hidden="true">
        <path className="ep-draw" pathLength="1" d="M2 7 H52 M80 7 H130" />
        <path className="ep-draw" pathLength="1" d={octagram(66, 7, 6.5)} />
      </svg>
      <h2 className="ep-family__name">{name}</h2>
    </div>
  )
}

function Couple({ data, ctx }: SectionProps) {
  const { couple } = data
  const ref = useRef<HTMLElement>(null)
  const heading =
    data.heading ?? 'With the blessings of Allah the Almighty, we request the honour of your presence at the Nikah of our children'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      const rng = createRng(ctx.seed)

      // The lantern row lowers on its chains, then sways from the rail; each glass flickers on its own.
      gsap.from('.ep-couple__valance', { clipPath: 'inset(0 0 100% 0)', duration: 1.8, ease: EASE.out, clearProps: 'clipPath' })
      gsap.fromTo('.ep-couple__valance', { rotate: -0.5 }, { rotate: 0.5, duration: 5.2, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 0%' })
      gsap.utils.toArray<HTMLElement>('.ep-couple__glow').forEach((glow) => {
        gsap.fromTo(glow, { opacity: 0.55 }, {
          opacity: 1,
          scale: rng.range(1.04, 1.14),
          duration: rng.range(0.9, 1.8),
          delay: rng.range(0, 1.2),
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })
      })

      // Arabic arrives whole: one gentle fade, never per letter.
      gsap.from('.ep-couple__bismillah', { opacity: 0, duration: 1.6, ease: 'power1.out', scrollTrigger: { trigger: '.ep-couple__bismillah', start: 'top 88%', once: true } })
      reveal('.ep-couple__translation', { trigger: '.ep-couple__bismillah', delay: 0.5 })
      gsap.from('.ep-couple__open .ep-draw', { strokeDashoffset: 1, duration: 1.4, stagger: 0.1, ease: EASE.inOut, scrollTrigger: { trigger: '.ep-couple__open', start: 'top 88%', once: true } })
      reveal('.ep-couple__title', { trigger: '.ep-couple__title' })
      reveal('.ep-couple__heading .ep-word', { trigger: '.ep-couple__heading', stagger: 0.035, duration: 0.8 })

      gsap.utils.toArray<HTMLElement>('.ep-family').forEach((card) => {
        const st = { trigger: card, start: 'top 82%', once: true }
        gsap.from(card, { opacity: 0, scale: 0.96, duration: 1.2, ease: EASE.expo, scrollTrigger: st })
        gsap.from(card.querySelector('.ep-family__crest'), { opacity: 0, scale: 0.9, filter: 'blur(6px)', duration: 1.1, delay: 0.3, ease: EASE.out, clearProps: 'filter', scrollTrigger: st })
        // Corners are mirrored with CSS, so they fade and unveil from their corner instead of scaling.
        gsap.from(card.querySelector('.ep-family__corner--l'), { opacity: 0, clipPath: 'inset(100% 100% 0 0)', duration: 1.3, delay: 0.55, ease: EASE.out, clearProps: 'clipPath', scrollTrigger: st })
        gsap.from(card.querySelector('.ep-family__corner--r'), { opacity: 0, clipPath: 'inset(100% 100% 0 0)', duration: 1.3, delay: 0.7, ease: EASE.out, clearProps: 'clipPath', scrollTrigger: st })
        gsap.from(card.querySelectorAll('.ep-family__label, .ep-family__parent, .ep-family__amp, .ep-family__name'), {
          opacity: 0, filter: 'blur(5px)', duration: 0.9, stagger: 0.08, delay: 0.45, ease: EASE.out, clearProps: 'filter', scrollTrigger: st,
        })
        gsap.from(card.querySelectorAll('.ep-family__rule .ep-draw'), { strokeDashoffset: 1, duration: 1.1, delay: 0.8, stagger: 0.12, ease: EASE.inOut, scrollTrigger: st })
      })

      // The girih knot weaves itself: rules, then each star, then the shared lozenge, then the mahr drop swings in.
      const knot = { trigger: '.ep-couple__knot', start: 'top 86%', once: true }
      gsap.from('.ep-couple__knot .ep-draw', { strokeDashoffset: 1, duration: 1.4, stagger: 0.12, ease: EASE.inOut, scrollTrigger: knot })
      gsap.from('.ep-couple__amp', { opacity: 0, scale: 0.6, duration: 1, delay: 0.9, ease: EASE.expo, scrollTrigger: knot })
      gsap.from('.ep-couple__mahr', { opacity: 0, rotate: 14, duration: 1.6, delay: 1.1, transformOrigin: '50% 0%', ease: 'sine.out', scrollTrigger: knot })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="ep-section ep-couple" aria-label="Families">
      <div className="ep-couple__lattice" aria-hidden="true" />
      <div className="ep-couple__valance" aria-hidden="true">
        <img src={valanceSrc} alt="" width={1000} height={513} decoding="async" />
        {LANTERNS.map(([x, y, s], i) => (
          <span key={i} className="ep-couple__glow" style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${18 * s}%` }} />
        ))}
      </div>

      <div className="ep-section__inner">
        <p className="ep-couple__bismillah ep-arabic" lang="ar" dir="rtl">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <p className="ep-couple__translation">In the name of Allah, the Most Gracious, the Most Merciful</p>
        <svg className="ep-couple__open ep-starrule" width="200" height="20" viewBox="0 0 200 20" aria-hidden="true">
          <path className="ep-draw" pathLength="1" d="M4 10 H78 M122 10 H196" />
          <path className="ep-draw" pathLength="1" d={octagram(100, 10, 9)} />
          <path className="ep-draw" pathLength="1" d="M82 10 L86 7 L90 10 L86 13 Z M118 10 L114 7 L110 10 L114 13 Z" />
        </svg>
        <h2 className="ep-couple__title">Two families, one light</h2>
        <p className="ep-couple__heading">
          <Words text={heading} />
        </p>

        <Family
          side="bride"
          label={couple.brideParentLabel ?? 'Daughter of'}
          father={couple.brideFather}
          mother={couple.brideMother}
          name={couple.brideFullName}
        />

        <div className="ep-couple__knot" aria-hidden="true">
          <svg viewBox="0 0 300 120" width="300" height="120">
            <path className="ep-draw" pathLength="1" d="M4 44 H82 M218 44 H296" />
            <path className="ep-draw" pathLength="1" d="M4 44 C-2 44 -2 36 4 36 M296 44 C302 44 302 36 296 36" />
            <path className="ep-draw" pathLength="1" d={octagram(124, 44, 40)} />
            <path className="ep-draw" pathLength="1" d={octagram(176, 44, 40)} />
            <path className="ep-draw" pathLength="1" d={octagram(124, 44, 26)} />
            <path className="ep-draw" pathLength="1" d={octagram(176, 44, 26)} />
            <path className="ep-draw ep-couple__lozenge" pathLength="1" d="M150 17 L165 44 L150 71 L135 44 Z" />
          </svg>
          <span className="ep-couple__amp">&amp;</span>
          <span className="ep-couple__mahr">
            <svg viewBox="0 0 24 52" width="18" height="40">
              <path d="M12 0 V22" stroke="currentColor" strokeWidth="1" />
              <circle cx="12" cy="6" r="1.3" fill="currentColor" />
              <circle cx="12" cy="13" r="1.3" fill="currentColor" />
              <circle cx="12" cy="20" r="1.3" fill="currentColor" />
              <path d="M12 24 C16 31 19 36 19 41 A7 7 0 0 1 5 41 C5 36 8 31 12 24Z" fill="url(#ep-mahr-g)" />
              <defs>
                <linearGradient id="ep-mahr-g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#F6DFA8" />
                  <stop offset="0.5" stopColor="#C9A06A" />
                  <stop offset="1" stopColor="#6F4F26" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </div>

        <Family
          side="groom"
          label={couple.groomParentLabel ?? 'Son of'}
          father={couple.groomFather}
          mother={couple.groomMother}
          name={couple.groomFullName}
        />
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'couple',
  Component: Couple,
  particles: [
    { sprite: 'khatam', motion: 'twinkle', count: 5, size: [8, 13], opacity: [0.15, 0.45], zone: 'margins', color: 'goldBright' },
    { sprite: 'lantern', motion: 'float', count: 6, size: [10, 18], opacity: [0.2, 0.55], zone: 'margins', color: 'lamp' },
  ],
  Divider: CoupleDivider,
}

export default plugin

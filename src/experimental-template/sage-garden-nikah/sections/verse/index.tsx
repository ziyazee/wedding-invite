/* Verse — the illuminated sanctuary. A carved sarlawh headpiece crowns a limestone cartouche that holds
   Surah Ar-Rum 30:21: Arabic once, whole, RTL in Amiri; the translation beneath; the citation last.
   Soft olive-branch gobo shadows drift across the plaster behind.
   Animation: the headpiece rises out of the cartouche edge, the Arabic block settles as one piece,
   translation words follow, the foot rosette turns into place. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { Arabic, Shamsa, khatamPath } from '../ornaments'
import sarlawhSrc from '../../assets/generated/verse-sarlawh-crest.webp'
import './verse.css'

function Verse({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const verse = data.verse

  useGSAP(
    () => {
      if (ctx.reducedMotion || !verse) return
      const st = { trigger: '.sgn-verse__cartouche', start: 'top 80%', once: true }
      reveal('.sgn-verse .sgn-eyebrow', { trigger: ref.current, start: 'top 78%' })
      gsap.from('.sgn-verse__cartouche', { opacity: 0, scale: 0.97, duration: 1.3, ease: EASE.out, scrollTrigger: st })
      gsap.from('.sgn-verse__crest', {
        opacity: 0,
        clipPath: 'inset(100% 0 0 0)',
        duration: 1.6,
        delay: 0.2,
        ease: EASE.expo,
        clearProps: 'clipPath',
        scrollTrigger: st,
      })
      gsap.from('.sgn-verse__gobo', { opacity: 0, duration: 2.4, ease: 'power1.out', scrollTrigger: st })
      gsap.to('.sgn-verse__gobo', {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      reveal('.sgn-verse__arabic', { trigger: '.sgn-verse__arabic', duration: 1.8, delay: 0.5, from: { filter: 'blur(10px)', scale: 0.985 } })
      gsap.from('.sgn-verse__rule .sgn-draw', {
        strokeDashoffset: 1,
        duration: 1.4,
        stagger: 0.1,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: '.sgn-verse__rule', start: 'top 90%', once: true },
      })
      reveal('.sgn-verse__translation .sgn-word', { trigger: '.sgn-verse__translation', stagger: 0.03, duration: 0.9 })
      reveal('.sgn-verse__cite', { trigger: '.sgn-verse__cite', start: 'top 94%' })
      gsap.from('.sgn-verse__foot', {
        opacity: 0,
        rotation: -45,
        scale: 0.5,
        duration: 1.2,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.sgn-verse__foot', start: 'top 96%', once: true },
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion, verse?.arabic] },
  )

  if (!verse) return null

  return (
    <section ref={ref} className="sgn-section sgn-verse" aria-label="A verse from the Qur'an">
      <span className="sgn-verse__gobo" aria-hidden="true" />
      <div className="sgn-section__inner">
        <p className="sgn-eyebrow">From the Holy Qur’an</p>
        <figure className="sgn-verse__cartouche">
          <img className="sgn-verse__crest" src={sarlawhSrc} alt="" width={695} height={272} loading="lazy" decoding="async" />
          <blockquote className="sgn-verse__quote">
            <Arabic text={verse.arabic} className="sgn-verse__arabic" />
            <svg className="sgn-verse__rule" width="160" height="14" viewBox="0 0 160 14" aria-hidden="true">
              <path className="sgn-draw" pathLength="1" d="M4 7 H66 M94 7 H156" />
              <path className="sgn-draw" pathLength="1" d={khatamPath(7, 80, 7)} />
            </svg>
            <p className="sgn-verse__translation">
              <Words text={`“${verse.translation}”`} />
            </p>
          </blockquote>
          {verse.citation ? <figcaption className="sgn-verse__cite">{verse.citation}</figcaption> : null}
          <Shamsa size={34} points={8} className="sgn-verse__foot" />
        </figure>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'verse',
  Component: Verse,
  particles: [
    { sprite: 'shamsa-star', motion: 'twinkle', count: 5, size: [12, 18], opacity: [0.2, 0.6], zone: 'margins', color: 'gold' },
    { sprite: 'gilt-mote', motion: 'float', count: 6, size: [8, 12], opacity: [0.25, 0.6], zone: 'full', color: 'goldBright' },
    { sprite: 'olive-leaf', motion: 'drift', count: 3, size: [12, 16], opacity: [0.3, 0.5], zone: 'margins', color: 'sageMist' },
  ],
}

export default plugin

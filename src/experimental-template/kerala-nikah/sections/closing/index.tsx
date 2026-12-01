/* Closing — "Dua". The painted arch over the backwater at sunset is the room: the nikah dua (live Arabic)
   and its English meaning sit in the clear sky inside the arch (x 15–85%, y 15–55% of the painting);
   the palms and water stay free. Last section, so no divider.
   Animation: a khatam rule draws, the Arabic arrives whole, the translation lands word by word,
   the names glow in. Depth: far plate lags most, arch frame less, text runs ahead. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import farSrc from '../../assets/generated/closing-far.jpg'
import nearSrc from '../../assets/generated/closing-near.webp'
import './closing.css'

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  useDepthParallax(ref, ctx.reducedMotion)
  const { couple } = data
  const blessing = data.blessing ?? 'May Allah bless you both, shower His blessings upon you, and unite you in goodness.'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.kn-closing__eyebrow', { trigger: ref.current, start: 'top 60%' })
      drawOn('.kn-closing__rule .kn-draw', { trigger: ref.current, start: 'top 55%', stagger: 0.1, duration: 1.4 })
      // The Arabic dua is revealed whole: opacity + focus only, never split into letters.
      gsap.from('.kn-closing__dua', {
        opacity: 0, filter: 'blur(7px)', duration: 2, ease: EASE.expo,
        scrollTrigger: { trigger: '.kn-closing__dua', start: 'top 85%', once: true },
      })
      reveal('.kn-closing__blessing .kn-word', { trigger: '.kn-closing__blessing', stagger: 0.05, duration: 0.9 })
      gsap.from('.kn-closing__sign', {
        opacity: 0, scale: 0.94, duration: 1.6, ease: EASE.expo,
        scrollTrigger: { trigger: '.kn-closing__sign', start: 'top 85%', once: true },
      })
      reveal('.kn-closing__date', { trigger: '.kn-closing__date', delay: 0.3 })
      // Water: the reflected sunset breathes slowly.
      gsap.to('.kn-closing__shimmer', { opacity: 0.55, duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="kn-section kn-closing" aria-label="Closing">
      <img className="kn-closing__layer kn-depth" data-depth="0.13" src={farSrc} alt="" width={720} height={1280} loading="lazy" decoding="async" />
      <div className="kn-closing__water kn-depth" data-depth="0.12" aria-hidden="true">
        <span className="kn-closing__shimmer" />
      </div>
      <img className="kn-closing__layer kn-depth" data-depth="0.07" src={nearSrc} alt="" width={720} height={1280} loading="lazy" decoding="async" />
      <div className="kn-closing__inner kn-depth" data-depth="-0.03">
        <p className="kn-closing__eyebrow">Dua</p>
        <svg className="kn-closing__rule" viewBox="0 0 120 12" width="120" height="12" aria-hidden="true">
          <path className="kn-draw" pathLength="1" d="M0 6 H46 M74 6 H120" />
          <path className="kn-draw" pathLength="1" d="M60 0 L63.5 4.5 L69 6 L63.5 7.5 L60 12 L56.5 7.5 L51 6 L56.5 4.5 Z" />
        </svg>
        <p className="kn-closing__dua" dir="rtl" lang="ar">بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ</p>
        <p className="kn-closing__blessing">
          <Words text={blessing} />
        </p>
        <p className="kn-closing__sign">
          {couple.groomName} &amp; {couple.brideName}
        </p>
        <p className="kn-closing__date">{formatLong(data.weddingDate)}</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'frond', motion: 'drift', count: 5, size: [14, 24], opacity: [0.2, 0.45], zone: 'margins', color: 'emerald' },
    { sprite: 'glow', motion: 'rise', count: 7, size: [9, 15], opacity: [0.35, 0.75], zone: 'lower', color: 'lamp' },
    { sprite: 'mulla', motion: 'twinkle', count: 4, size: [10, 14], opacity: [0.35, 0.7], zone: 'upper', color: 'mulla' },
  ],
}

export default plugin

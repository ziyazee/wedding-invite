/* Opening — the teak jharokha over the backwater. Image mode: no gate, slow push; the Bismillah and the
   names settle into the clear sky band inside the window (about 22–46% of the painting).
   Three depth planes: far sky/shore plate (lags most), near teak frame, and the two lantern glows
   that travel with the frame. The scroll hint sits on the laterite threshold step. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import OpeningDivider from './Divider'
import farSrc from '../../assets/generated/opening-far.jpg'
import './opening.css'

function formatDotDate(iso: string): string {
  const d = new Date(iso)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  return `${dd} · ${mm} · ${d.getFullYear()}`
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate } = data
  const media = ctx.media
  const sectionRef = useRef<HTMLElement>(null)
  useDepthParallax(sectionRef, ctx.reducedMotion)

  useGSAP(
    (_context, safe) => {
      if (ctx.reducedMotion) return

      // Arabic is revealed whole (opacity + focus), never split into letters.
      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      tl.from('.kn-opening__bismillah', { opacity: 0, filter: 'blur(8px)', scale: 1.06, duration: 1.8 }, 0)
        .from('.kn-opening__name--groom', { opacity: 0, filter: 'blur(6px)', duration: 1.4 }, 0.9)
        .from('.kn-opening__amp', { opacity: 0, scale: 0.6, duration: 1 }, 1.3)
        .from('.kn-opening__name--bride', { opacity: 0, filter: 'blur(6px)', duration: 1.4 }, 1.5)
        .from('.kn-opening__orn .kn-draw', { strokeDashoffset: 1, duration: 1.5, stagger: 0.12, ease: 'power2.inOut' }, 2)
        .from('.kn-opening__date', { opacity: 0, duration: 1.1 }, 2.6)
        .from('.kn-opening__hint', { opacity: 0, duration: 1 }, 3.2)
      tl.progress(0)

      // Slow breath of the whole stage, as if the camera drifts toward the water.
      gsap.to('.kn-opening__stage', { scale: 1.05, duration: 28, ease: 'none', yoyo: true, repeat: -1 })
      // Hung lanterns: a slow, uneven swell of light (no flame flicker; these are glass lanterns).
      gsap.to('.kn-opening__lamp--l', { opacity: 0.45, scale: 0.92, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      gsap.to('.kn-opening__lamp--r', { opacity: 0.5, scale: 0.94, duration: 4.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.8 })
      // The sky pool behind the type breathes like the kayal at sunset.
      gsap.to('.kn-opening__glow', { opacity: 0.55, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      // Garland sway: the near plate's jasmine rail drifts a hair.
      gsap.to('.kn-opening__sheen', { xPercent: 12, duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      let started = false
      const play = () => {
        if (started) return
        started = true
        tl.play()
      }
      const img = sectionRef.current?.querySelector<HTMLImageElement>('.kn-opening__near')
      const go = safe!(() => window.setTimeout(play, 350))
      if (img?.complete) go()
      else img?.addEventListener('load', go, { once: true })
      const fallback = window.setTimeout(play, 2500)
      return () => window.clearTimeout(fallback)
    },
    { scope: sectionRef, dependencies: [ctx.reducedMotion, media?.src] },
  )

  return (
    <section ref={sectionRef} className="kn-section kn-opening" aria-label="Wedding invitation" data-depth-origin="top" data-depth-clamp="1200">
      <div className="kn-opening__stage" role="img" aria-label={media?.alt}>
        <img className="kn-opening__far kn-depth" data-depth="0.36" src={farSrc} alt="" width={720} height={1280} decoding="async" />
        {/* Water sheen rides with the far plate: a soft gold streak slides over the lagoon. */}
        <div className="kn-opening__water kn-depth" data-depth="0.34" aria-hidden="true">
          <span className="kn-opening__sheen" />
        </div>
        {media ? (
          <img className="kn-opening__near kn-depth" data-depth="0.28" src={media.src} alt="" width={720} height={1280} decoding="async" fetchPriority="high" />
        ) : null}
        <div className="kn-opening__lamps kn-depth" data-depth="0.28" aria-hidden="true">
          <span className="kn-opening__lamp kn-opening__lamp--l" />
          <span className="kn-opening__lamp kn-opening__lamp--r" />
        </div>
      </div>
      <div className="kn-opening__veil" />
      <div className="kn-opening__glow" aria-hidden="true" />

      <div className="kn-opening__content">
        <p className="kn-opening__bismillah" dir="rtl" lang="ar">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <h1 className="kn-opening__names">
          <span className="kn-opening__name--groom">{couple.groomName}</span>
          <span className="kn-opening__amp">&amp;</span>
          <span className="kn-opening__name--bride">{couple.brideName}</span>
        </h1>
        <svg className="kn-opening__orn" width="150" height="14" viewBox="0 0 150 14" aria-hidden="true">
          <path className="kn-draw" pathLength="1" d="M0 7 H58" />
          <path className="kn-draw" pathLength="1" d="M75 1 L78.5 5.5 L84 7 L78.5 8.5 L75 13 L71.5 8.5 L66 7 L71.5 5.5 Z" />
          <path className="kn-draw" pathLength="1" d="M92 7 H150" />
        </svg>
        <p className="kn-opening__date">{formatDotDate(weddingDate)}</p>
      </div>

      <div className="kn-opening__hint" aria-hidden="true">
        Scroll
        <i />
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'opening',
  Component: Opening,
  media: 'self',
  particles: [
    { sprite: 'glow', motion: 'rise', count: 8, size: [10, 18], opacity: [0.35, 0.7], zone: 'lower', color: 'lamp' },
    { sprite: 'mulla', motion: 'float', count: 5, size: [12, 18], opacity: [0.5, 0.85], zone: 'margins', color: 'mulla' },
  ],
  Divider: OpeningDivider,
}

export default plugin

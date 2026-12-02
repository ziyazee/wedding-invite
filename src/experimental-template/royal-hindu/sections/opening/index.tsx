/* Opening — "Shubh Vivah": a carved torana opening onto the Padma-Sarovar at godhuli.
   Three painted planes separate in depth as you scroll: the far sky and ghats lag the most, the
   mandapa less, the torana frame barely at all, so the doorway opens up. The mandapa's base sits
   behind the threshold slab (82–88% of the painting), so the lag never shows a seam.
   Text lives in the clear sky inside the arch (about 26–50% of the painting); the sacred apex
   line appears once, here, uncropped and above the names. Image mode: no gate, slow push. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import OpeningDivider from './Divider'
import midSrc from '../../assets/generated/opening-mid-mandapa.webp'
import nearSrc from '../../assets/generated/opening-near-torana.webp'
import './opening.css'

function formatDotDate(iso: string): string {
  const d = new Date(iso)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  return `${dd} · ${mm} · ${d.getFullYear()}`
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate } = data
  const sectionId = useCatalogSection('opening')
  const groomName = <CatalogText field="opening.groom" label="Groom name">{couple.groomName}</CatalogText>
  const brideName = <CatalogText field="opening.bride" label="Bride name">{couple.brideName}</CatalogText>
  const media = ctx.media
  const longNames = couple.groomName.length + couple.brideName.length > 16
  const sectionRef = useRef<HTMLElement>(null)
  useDepthParallax(sectionRef, ctx.reducedMotion)

  useGSAP(
    (_context, safe) => {
      if (ctx.reducedMotion) return

      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      tl.from('.rh-opening__seal .rh-draw', { strokeDashoffset: 1, duration: 1.4, stagger: 0.06, ease: EASE.inOut }, 0)
        .from('.rh-opening__apex', { opacity: 0, filter: 'blur(6px)', duration: 1.2, clearProps: 'filter' }, 0.4)
        .from('.rh-opening__eyebrow', { opacity: 0, letterSpacing: '0.6em', duration: 1.4 }, 0.9)
        .from('.rh-opening__name--first', { opacity: 0, filter: 'blur(12px)', scale: 1.08, duration: 1.4, clearProps: 'filter' }, 1.2)
        .from('.rh-opening__amp', { opacity: 0, scale: 0.5, rotate: -20, duration: 1 }, 1.6)
        .from('.rh-opening__name--second', { opacity: 0, filter: 'blur(12px)', scale: 1.08, duration: 1.4, clearProps: 'filter' }, 1.85)
        .from('.rh-opening__orn .rh-draw', { strokeDashoffset: 1, duration: 1.4, stagger: 0.08, ease: EASE.inOut }, 2.3)
        .fromTo('.rh-opening__date', { opacity: 0, clipPath: 'inset(0% 50% 0% 50%)' }, { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, clearProps: 'clipPath' }, 2.7)
        .from('.rh-opening__hint', { opacity: 0, duration: 1 }, 3.4)
      tl.progress(0)

      // Slow push through the torana toward the mandapa, then back.
      gsap.to('.rh-opening__stage', { scale: 1.05, duration: 28, ease: 'none', yoyo: true, repeat: -1 })
      // The vedi lamp inside the mandapa breathes.
      gsap.to('.rh-opening__vedi', { opacity: 0.95, scale: 1.18, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      // Lamplight pool behind the greeting.
      gsap.to('.rh-opening__glow', { opacity: 0.85, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 })

      let started = false
      const play = () => {
        if (started) return
        started = true
        tl.play()
      }
      const img = sectionRef.current?.querySelector<HTMLImageElement>('.rh-opening__near')
      const go = safe!(() => window.setTimeout(play, 350))
      if (img?.complete) go()
      else img?.addEventListener('load', go, { once: true })
      const fallback = window.setTimeout(play, 2500)
      return () => window.clearTimeout(fallback)
    },
    { scope: sectionRef, dependencies: [ctx.reducedMotion, media?.src] },
  )

  return (
    <section ref={sectionRef} className="rh-section rh-opening" aria-label="Wedding invitation" data-depth-origin="top" data-depth-clamp="1200" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      {media ? <img className="rh-opening__backdrop" src={media.src} alt="" decoding="async" /> : null}
      <div className="rh-opening__stage" role="img" aria-label={media?.alt}>
        {media ? (
          <img className="rh-opening__far rh-depth" data-depth="0.38" src={media.src} alt="" width={1080} height={1920} decoding="async" fetchPriority="high" />
        ) : null}
        <div className="rh-opening__mid rh-depth" data-depth="0.22">
          <img src={midSrc} alt="" width={1080} height={1920} decoding="async" />
          <i className="rh-opening__vedi" aria-hidden="true" />
        </div>
        <img className="rh-opening__near rh-depth" data-depth="0.06" src={nearSrc} alt="" width={1080} height={1920} decoding="async" fetchPriority="high" />
      </div>
      <div className="rh-opening__veil" />
      <div className={`rh-opening__glow${longNames ? ' is-long' : ''}`} aria-hidden="true" />

      <div className={`rh-opening__content rh-depth${longNames ? ' is-long' : ''}`} data-depth="-0.05">
        <svg className="rh-opening__seal" width="30" height="30" viewBox="0 0 40 40" aria-hidden="true">
          <circle className="rh-draw" pathLength="1" cx="20" cy="20" r="4" />
          <path className="rh-draw" pathLength="1" d="M20 16 C17 11 18 6 20 2 C22 6 23 11 20 16 M24 20 C29 17 34 18 38 20 C34 22 29 23 24 20 M20 24 C23 29 22 34 20 38 C18 34 17 29 20 24 M16 20 C11 23 6 22 2 20 C6 18 11 17 16 20" />
          <path className="rh-draw" pathLength="1" d="M22.8 17.2 C25 12.6 28.6 10.4 32.7 7.3 C29.6 11.4 27.4 15 22.8 17.2 M22.8 22.8 C27.4 25 29.6 28.6 32.7 32.7 C28.6 29.6 25 27.4 22.8 22.8 M17.2 22.8 C15 27.4 11.4 29.6 7.3 32.7 C10.4 28.6 12.6 25 17.2 22.8 M17.2 17.2 C12.6 15 10.4 11.4 7.3 7.3 C11.4 10.4 15 12.6 17.2 17.2" />
        </svg>
        <p className="rh-opening__apex rh-deva" lang="sa">॥ श्री गणेशाय नमः ॥</p>
        <p className="rh-opening__eyebrow">
          <span className="rh-deva" lang="hi">शुभ विवाह</span>
          <span className="rh-opening__eyebrow-en">Shubh Vivah</span>
        </p>
        <h1 className="rh-opening__names">
          <span className="rh-opening__name--first">{data.brideFirst ? brideName : groomName}</span>
          <span className="rh-opening__amp">&amp;</span>
          <span className="rh-opening__name--second">{data.brideFirst ? groomName : brideName}</span>
        </h1>
        <svg className="rh-opening__orn" width="200" height="16" viewBox="0 0 200 16" aria-hidden="true">
          <path className="rh-draw" pathLength="1" d="M4 8 H70 C76 8 78 4 82 4 C86 4 86 8 90 8" />
          <path className="rh-draw" pathLength="1" d="M196 8 H130 C124 8 122 4 118 4 C114 4 114 8 110 8" />
          <path className="rh-draw" pathLength="1" d="M100 1 C104 4 105 8 100 15 C95 8 96 4 100 1 Z" />
          <path className="rh-draw" pathLength="1" d="M100 15 C96 13 92 10 90 6 C94 7 98 10 100 15 C102 10 106 7 110 6 C108 10 104 13 100 15" />
        </svg>
        <p className="rh-opening__date"><CatalogText field="opening.date" label="Wedding date">{formatDotDate(weddingDate)}</CatalogText></p>
      </div>

      <div className="rh-opening__hint" aria-hidden="true">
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
    { sprite: 'diya-mote', motion: 'rise', count: 9, size: [9, 16], opacity: [0.45, 0.85], zone: 'lower', color: 'lamp' },
    { sprite: 'padma-petal', motion: 'float', count: 6, size: [12, 20], opacity: [0.4, 0.75], zone: 'margins', color: 'lotus' },
  ],
  Divider: OpeningDivider,
}

export default plugin

/* Opening — the sunlit sage portico. Text sits in the measured quiet niche between the jali pilasters
   (about y 14–70% of the plate), in deep olive and brass with no scrim.
   Image mode: no gate, a slow push into the niche, then the monogram rosette sets, the names focus in,
   the threshold rule draws and the An-Naba epigraph settles as one block.
   A video still works (tap to open) if a later design supplies one. */

import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MediaSlot, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { Arabic, Shamsa, khatamPath } from '../ornaments'
import medallionSrc from '../../assets/generated/opening-monogram-medallion.webp'
import './opening.css'

function formatLongDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate, openingVerse } = data
  const media = ctx.media
  const isVideo = media?.type === 'video'
  const gate = (ctx.options.gate as 'tap' | 'none' | undefined) ?? (isVideo ? 'tap' : 'none')
  const revealAtSec = (ctx.options.revealAtSec as number | undefined) ?? 3.5
  const needsTap = gate === 'tap' && isVideo && !ctx.reducedMotion
  const place = data.venue?.name

  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const revealTl = useRef<gsap.core.Timeline | null>(null)
  const revealed = useRef(false)
  const [opened, setOpened] = useState(!needsTap)

  const playReveal = () => {
    if (revealed.current) return
    revealed.current = true
    revealTl.current?.play()
  }

  useEffect(() => {
    if (!needsTap) return
    ctx.scroll.stop()
    return () => ctx.scroll.start()
  }, [needsTap, ctx.scroll])

  const { contextSafe } = useGSAP(
    (_context, safe) => {
      if (ctx.reducedMotion) return

      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      tl.from('.sgn-opening__glow', { opacity: 0, scale: 0.8, duration: 2.2 }, 0)
        .from('.sgn-opening__mono', { opacity: 0, scale: 0.8, rotation: -11.25, duration: 1.6, ease: EASE.expo }, 0.1)
        .from('.sgn-opening__verse', { opacity: 0, filter: 'blur(8px)', duration: 1.8, clearProps: 'filter' }, 0.5)
        .from('.sgn-opening__eyebrow', { opacity: 0, letterSpacing: '0.6em', duration: 1.4 }, 1.1)
        .from('.sgn-opening__name--bride', { opacity: 0, filter: 'blur(12px)', scale: 1.05, duration: 1.5, clearProps: 'filter' }, 1.3)
        .from('.sgn-opening__amp', { opacity: 0, scale: 0.5, duration: 1.1 }, 1.75)
        .from('.sgn-opening__name--groom', { opacity: 0, filter: 'blur(12px)', scale: 1.05, duration: 1.5, clearProps: 'filter' }, 1.9)
        .from('.sgn-opening__rule .sgn-draw', { strokeDashoffset: 1, duration: 1.5, stagger: 0.1, ease: 'power2.inOut' }, 2.4)
        .from('.sgn-opening__rule .sgn-fill-gold', { opacity: 0, scale: 0, transformOrigin: '50% 50%', duration: 0.8 }, 2.9)
        .from('.sgn-opening__date, .sgn-opening__place', { opacity: 0, filter: 'blur(6px)', duration: 1.2, stagger: 0.15, clearProps: 'filter' }, 2.9)
        .from('.sgn-opening__hint', { opacity: 0, duration: 1 }, 3.6)
      revealTl.current = tl
      tl.progress(0)

      if (!isVideo) {
        gsap.fromTo(
          '.sgn-opening__media .sgn-media__inner',
          { scale: 1.08, transformOrigin: '50% 38%' },
          { scale: 1, duration: 9, ease: 'power2.out' },
        )
        gsap.to('.sgn-opening__media .sgn-media__el', { scale: 1.04, duration: 26, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 9 })
        const img = sectionRef.current?.querySelector<HTMLImageElement>('.sgn-media__el')
        const go = safe!(() => window.setTimeout(playReveal, 450))
        if (img?.complete) go()
        else img?.addEventListener('load', go, { once: true })
        const fallback = window.setTimeout(playReveal, 2600)
        return () => window.clearTimeout(fallback)
      }
    },
    { scope: sectionRef, dependencies: [ctx.reducedMotion, isVideo, media?.src] },
  )

  const handleOpen = contextSafe(() => {
    if (opened) return
    setOpened(true)
    ctx.scroll.start()
    ctx.music.start()
    gsap.to('.sgn-opening__cta', { opacity: 0, duration: 0.5, ease: 'power1.out', pointerEvents: 'none' })
    const video = videoRef.current
    if (!video) return playReveal()
    video.play().catch(playReveal)
    window.setTimeout(playReveal, (revealAtSec + 5) * 1000)
  })

  return (
    <section ref={sectionRef} className="sgn-section sgn-opening" aria-label="Wedding invitation">
      {media ? (
        <MediaSlot
          className="sgn-opening__media"
          media={{ ...media, overlay: 'none', slot: 'background' }}
          reducedMotion={ctx.reducedMotion}
          priority
          controlled
          videoRef={videoRef}
          videoProps={{
            onTimeUpdate: (e) => {
              if (e.currentTarget.currentTime >= revealAtSec) playReveal()
            },
            onEnded: playReveal,
            onError: playReveal,
          }}
        />
      ) : null}

      <div className="sgn-opening__content">
        <span className="sgn-opening__glow" aria-hidden="true" />
        <span className="sgn-opening__mono">
          <img src={medallionSrc} alt="" width={421} height={421} decoding="async" />
          <span className="sgn-opening__initials" aria-hidden="true">
            {couple.brideName.charAt(0)}
            <i>&amp;</i>
            {couple.groomName.charAt(0)}
          </span>
        </span>

        {openingVerse ? (
          <div className="sgn-opening__verse">
            <Arabic text={openingVerse.arabic} className="sgn-opening__arabic" />
            <p className="sgn-opening__translation">“{openingVerse.translation}”</p>
            {openingVerse.citation ? <p className="sgn-opening__cite">{openingVerse.citation}</p> : null}
          </div>
        ) : null}

        <p className="sgn-eyebrow sgn-opening__eyebrow">The Nikkah of</p>
        <h1 className="sgn-opening__names">
          <span className="sgn-opening__name--bride">{couple.brideName}</span>
          <span className="sgn-opening__amp">&amp;</span>
          <span className="sgn-opening__name--groom">{couple.groomName}</span>
        </h1>

        <svg className="sgn-opening__rule" width="220" height="18" viewBox="0 0 220 18" aria-hidden="true">
          <path className="sgn-draw" pathLength="1" d="M4 9 H86 M134 9 H216" />
          <path className="sgn-draw sgn-draw--fine" pathLength="1" d="M30 13 H86 M134 13 H190" />
          <path className="sgn-draw" pathLength="1" d={khatamPath(8, 110, 9)} />
          <circle className="sgn-fill-gold" cx="110" cy="9" r="2.2" />
          <circle className="sgn-fill-gold" cx="92" cy="9" r="1.2" />
          <circle className="sgn-fill-gold" cx="128" cy="9" r="1.2" />
        </svg>

        <p className="sgn-opening__date">{formatLongDate(weddingDate)}</p>
        {place ? <p className="sgn-opening__place">{place}</p> : null}
      </div>

      {needsTap && !opened ? (
        <button type="button" className="sgn-opening__cta" onClick={handleOpen} aria-label="Open the invitation">
          <Shamsa size={70} points={8} className="sgn-opening__cta-seal">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M7 4 L19 12 L7 20 Z" />
            </svg>
          </Shamsa>
          <span className="sgn-opening__cta-text">Tap to open</span>
        </button>
      ) : null}

      <div className="sgn-opening__hint" aria-hidden="true">
        <span>Scroll</span>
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
    { sprite: 'jasmine', motion: 'fall', count: 6, size: [12, 18], opacity: [0.55, 0.9], zone: 'margins', color: 'jasmine' },
    { sprite: 'gilt-mote', motion: 'twinkle', count: 9, size: [8, 14], opacity: [0.25, 0.75], zone: 'full', color: 'goldBright' },
    { sprite: 'olive-leaf', motion: 'drift', count: 4, size: [12, 18], opacity: [0.35, 0.6], zone: 'margins', color: 'sageMist' },
  ],
}

export default plugin

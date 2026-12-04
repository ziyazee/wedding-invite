/* Opening — the original film: a scroll on emerald velvet unrolls into a blank sheet, and only the
   couple's names and the date are written onto it. Nothing else lives on the first screen.
   Tap to open sits in the quiet velvet above the rolled scroll (never over it). The ink soaks in
   from 2.45 s, once the sheet is wide enough, and settles on the held last frame.
   Reduced motion, image mode and video failure all show the still of the opened sheet. */

import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MediaSlot, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import OpeningDivider from './Divider'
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
  const isVideo = media?.type === 'video'
  const still = ctx.options.still as string | undefined
  const revealAtSec = (ctx.options.revealAtSec as number | undefined) ?? 2.45
  const needsTap = isVideo && !ctx.reducedMotion

  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const revealTl = useRef<gsap.core.Timeline | null>(null)
  const revealed = useRef(false)
  const [opened, setOpened] = useState(!needsTap)
  const [showStill, setShowStill] = useState(ctx.reducedMotion && isVideo)

  const playReveal = () => {
    if (revealed.current) return
    revealed.current = true
    revealTl.current?.play()
  }

  // Scroll stays locked until the invitation is opened.
  useEffect(() => {
    if (!needsTap) return
    ctx.scroll.stop()
    return () => ctx.scroll.start()
  }, [needsTap, ctx.scroll])

  const { contextSafe } = useGSAP(
    (_context, safe) => {
      if (ctx.reducedMotion) return

      // Ink soak: no travel, only opacity, focus and a breath of tracking, like ink taking to paper.
      const ink = { opacity: 0, filter: 'blur(6px)', letterSpacing: '-0.03em', duration: 0.95, ease: EASE.out }
      const tl = gsap.timeline({ paused: true })
      tl.from('.ep-opening__name--first', ink, 0)
        .from('.ep-opening__amp', { opacity: 0, scale: 0.7, filter: 'blur(4px)', duration: 0.8, ease: EASE.out }, 0.3)
        .from('.ep-opening__name--second', ink, 0.5)
        .from('.ep-opening__orn .ep-draw', { strokeDashoffset: 1, duration: 1.1, stagger: 0.08, ease: EASE.inOut }, 0.75)
        .from('.ep-opening__orn .ep-opening__orn-star', { opacity: 0, scale: 0.4, rotate: -45, transformOrigin: '50% 50%', duration: 0.9, ease: EASE.expo }, 1)
        .from('.ep-opening__date', { opacity: 0, filter: 'blur(4px)', letterSpacing: '0.1em', duration: 1, ease: EASE.out }, 0.95)
        .from('.ep-opening__hint', { opacity: 0, duration: 0.9 }, 1.9)
      revealTl.current = tl
      tl.progress(0)

      if (!isVideo) {
        // Image mode: no gate; a very slow push, then the ink once the sheet has landed.
        gsap.fromTo('.ep-opening__media .ep-media__inner', { scale: 1 }, { scale: 1.04, duration: 18, ease: 'sine.inOut', yoyo: true, repeat: -1 })
        const img = sectionRef.current?.querySelector<HTMLImageElement>('.ep-media__el')
        const go = safe!(() => window.setTimeout(playReveal, 450))
        if (img?.complete) go()
        else img?.addEventListener('load', go, { once: true })
        const fallback = window.setTimeout(playReveal, 2500)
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
    gsap.to('.ep-opening__cta', { opacity: 0, filter: 'blur(4px)', duration: 0.6, ease: 'power1.out', pointerEvents: 'none' })
    const video = videoRef.current
    if (!video) return playReveal()
    video.play().catch(() => {
      setShowStill(true)
      playReveal()
    })
    // The film is 4 s; if it stalls, the names still arrive.
    window.setTimeout(playReveal, (revealAtSec + 6) * 1000)
  })

  const failed = () => {
    setShowStill(true)
    playReveal()
  }

  return (
    <section ref={sectionRef} className="ep-section ep-opening" aria-label="Wedding invitation">
      {media ? (
        <MediaSlot
          className="ep-opening__media"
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
            onError: failed,
          }}
        />
      ) : null}
      {showStill && still ? <img className="ep-opening__still" src={still} alt="" decoding="async" /> : null}
      <div className="ep-opening__lift" aria-hidden="true" />

      <div className="ep-opening__content">
        <h1 className="ep-opening__names">
          <span className="ep-opening__name ep-opening__name--first">{couple.brideName}</span>
          <span className="ep-opening__amp">&amp;</span>
          <span className="ep-opening__name ep-opening__name--second">{couple.groomName}</span>
        </h1>
        <svg className="ep-opening__orn" width="168" height="18" viewBox="0 0 168 18" aria-hidden="true">
          <path className="ep-draw" pathLength="1" d="M4 9 H66" />
          <path className="ep-draw" pathLength="1" d="M102 9 H164" />
          <path className="ep-draw" pathLength="1" d="M66 9 C70 6 72 6 74 9 M102 9 C98 6 96 6 94 9" />
          <g className="ep-opening__orn-star">
            <path d="M84 1.5 L86.2 5.6 L90.6 4.4 L89.4 8.8 L93.5 9 L89.4 9.2 L90.6 13.6 L86.2 12.4 L84 16.5 L81.8 12.4 L77.4 13.6 L78.6 9.2 L74.5 9 L78.6 8.8 L77.4 4.4 L81.8 5.6 Z" />
          </g>
        </svg>
        <p className="ep-opening__date">{formatDotDate(weddingDate)}</p>
      </div>

      {needsTap && !opened ? (
        <button type="button" className="ep-opening__cta" onClick={handleOpen} aria-label="Open the invitation">
          <svg className="ep-opening__cta-star" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1.5 L15 6.8 L20.5 5.3 L19 10.8 L22.5 12 L19 13.2 L20.5 18.7 L15 17.2 L12 22.5 L9 17.2 L3.5 18.7 L5 13.2 L1.5 12 L5 10.8 L3.5 5.3 L9 6.8 Z" />
          </svg>
          <span>Tap to open</span>
        </button>
      ) : null}

      <div className="ep-opening__hint" aria-hidden="true">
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
    { sprite: 'lantern', motion: 'rise', count: 6, size: [8, 14], opacity: [0.25, 0.55], zone: 'margins', color: 'lamp' },
    { sprite: 'khatam', motion: 'twinkle', count: 4, size: [6, 10], opacity: [0.15, 0.45], zone: 'upper', color: 'goldBright' },
  ],
  Divider: OpeningDivider,
}

export default plugin

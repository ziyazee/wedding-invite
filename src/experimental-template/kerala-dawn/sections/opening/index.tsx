/* Opening — nocturnal Kerala river mandapam.
   Video mode: tap-to-open kindles the oil-lamp animation + music + scroll; names materialize in the
   upper starry sky band (10–35% Y) while the gopuram and river mandapam (38–72% Y) stay completely clear.
   Image mode (?opening=image): gentle Ken Burns drift, immediate reveal after paint. */

import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MediaSlot, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import MusicButton from '../../core/MusicButton'
import OpeningDivider from './Divider'
import './opening.css'

function formatCeremonyDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate, invocation } = data
  const media = ctx.media
  const isVideo = media?.type === 'video'
  const gate = (ctx.options.gate as 'tap' | 'none' | undefined) ?? (isVideo ? 'tap' : 'none')
  const revealAtSec = (ctx.options.revealAtSec as number | undefined) ?? 5.8
  const needsTap = gate === 'tap' && isVideo && !ctx.reducedMotion
  const sectionId = useCatalogSection('opening')
  const groomName = <span className="kd-opening__name--groom"><CatalogText field="opening.groom" label="Groom name">{couple.groomName}</CatalogText></span>
  const brideName = <span className="kd-opening__name--bride"><CatalogText field="opening.bride" label="Bride name">{couple.brideName}</CatalogText></span>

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
    if (!needsTap || opened) return
    ctx.scroll.stop()
    return () => ctx.scroll.start()
  }, [needsTap, opened, ctx.scroll])

  const { contextSafe } = useGSAP(
    (_context, safe) => {
      if (ctx.reducedMotion) return

      /* Malayalam invocation is NEVER tracked or split; reveals use opacity + soft focus pull + scale. */
      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      tl.from('.kd-opening__invocation', { opacity: 0, filter: 'blur(8px)', duration: 1.2 }, 0)
        .from('.kd-opening__name--groom', { opacity: 0, filter: 'blur(14px)', scale: 1.05, duration: 1.45 }, 0.2)
        .from('.kd-opening__amp', { opacity: 0, scale: 0.72, duration: 1.0 }, 0.65)
        .from('.kd-opening__name--bride', { opacity: 0, filter: 'blur(14px)', scale: 1.05, duration: 1.45 }, 0.9)
        .from('.kd-opening__orn .kd-draw', { strokeDashoffset: 1, duration: 1.5, stagger: 0.12, ease: 'power2.inOut' }, 1.45)
        .from('.kd-opening__orn .kd-opening__flame', { opacity: 0, scale: 0.4, transformOrigin: '50% 80%', duration: 0.9 }, 1.75)
        .from('.kd-opening__date', { opacity: 0, filter: 'blur(6px)', duration: 1.15 }, 1.95)
        .from('.kd-opening__hint', { opacity: 0, duration: 1.0 }, 2.65)
      revealTl.current = tl
      tl.progress(0)

      if (!isVideo) {
        gsap.to('.kd-opening__media .kd-media__inner', {
          scale: 1.08,
          duration: 22,
          ease: 'none',
          yoyo: true,
          repeat: -1,
        })
        const img = sectionRef.current?.querySelector<HTMLImageElement>('.kd-media__el')
        const go = safe!(() => window.setTimeout(playReveal, 300))
        if (img?.complete) go()
        else img?.addEventListener('load', go, { once: true })
        const fallback = window.setTimeout(playReveal, 2400)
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
    gsap.to('.kd-opening__cta', { opacity: 0, scale: 0.94, duration: 0.55, ease: 'power2.out', pointerEvents: 'none' })
    const video = videoRef.current
    if (!video) {
      playReveal()
      return
    }
    video.play().catch(playReveal)
    window.setTimeout(playReveal, (revealAtSec + 3.5) * 1000)
  })

  return (
    <section ref={sectionRef} className="kd-section kd-opening" aria-label="Wedding invitation" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      {media ? (
        <MediaSlot
          className="kd-opening__media"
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

      <div className="kd-opening__veil" aria-hidden="true" />

      <div className="kd-opening__content">
        <p className="kd-malayalam kd-opening__invocation" lang="ml">
          {invocation ?? 'ഹരിഃ ശ്രീ ഗണപതയേ നമഃ'}
        </p>
        <h1 className="kd-opening__names">
          {data.brideFirst ? brideName : groomName}
          <span className="kd-opening__amp" aria-hidden="true">&amp;</span>
          {data.brideFirst ? groomName : brideName}
        </h1>
        {/* Chased kasavu rule with central nilavilakku flame */}
        <svg className="kd-opening__orn" width="224" height="24" viewBox="0 0 224 24" aria-hidden="true">
          <path className="kd-draw" pathLength="1" d="M6 15 H92" />
          <path className="kd-draw" pathLength="1" d="M98 15 L105 11 L112 15 L119 11 L126 15" />
          <path className="kd-draw" pathLength="1" d="M104 18 C108 21 116 21 120 18" />
          <path
            className="kd-opening__flame"
            d="M112 2 C115.4 6.8 116 10.8 112 14.2 C108 10.8 108.6 6.8 112 2 Z"
            fill="var(--kd-lamp)"
          />
          <path className="kd-draw" pathLength="1" d="M132 15 H218" />
        </svg>
        <p className="kd-opening__date"><CatalogText field="opening.date" label="Wedding date">{formatCeremonyDate(weddingDate)}</CatalogText></p>
      </div>

      {needsTap && !opened ? (
        <button
          type="button"
          className="kd-opening__cta"
          onClick={handleOpen}
          aria-label="Kindle the lamps and open the wedding invitation"
        >
          <span className="kd-opening__seal" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="21" stroke="currentColor" strokeOpacity="0.42" strokeWidth="1" strokeDasharray="2 3" />
              {/* Nilavilakku lamp & flame */}
              <path
                d="M24 9 C27.2 14 27.8 18.2 24 21.5 C20.2 18.2 20.8 14 24 9 Z"
                fill="var(--kd-lamp)"
              />
              <path
                d="M16 23.5 C19 26 29 26 32 23.5 L29.5 27 H18.5 L16 23.5 Z"
                fill="currentColor"
              />
              <path
                d="M24 27 V35 M19 35 H29 M17 37.5 H31"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="kd-opening__cta-label">Kindle the Lamps</span>
          <span className="kd-opening__cta-sub">Tap to open with music</span>
        </button>
      ) : null}

      <div className="kd-opening__hint" aria-hidden="true">
        <span>Enter the Poomukham</span>
        <i />
      </div>

      {/* Sits exactly over the AI mark in the video's lower-right corner. */}
      <MusicButton music={ctx.music} placement="opening" />
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'opening',
  Component: Opening,
  media: 'self',
  particles: [
    { sprite: 'firefly', motion: 'twinkle', count: 14, size: [9, 17], opacity: [0.22, 0.85], zone: 'full', color: 'lamp' },
    { sprite: 'deepam', motion: 'rise', count: 5, size: [10, 15], opacity: [0.35, 0.78], zone: 'lower', color: 'goldBright' },
  ],
  Divider: OpeningDivider,
}

export default plugin

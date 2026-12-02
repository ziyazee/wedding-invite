/* Opening — always first and fixed. A whitewashed wall with a blue Santorini door sits over the caldera.
   Tapping Open unlocks scroll, starts the music, swings the door open and walks through it, and the watercolour vista pushes in
   while "Save the Date" settles into the quiet sky band at the top of the painting.
   The gate applies in image mode too. Options: gate ('tap' | 'none'). */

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

function formatLongDate(iso: string): { weekday: string; full: string } {
  const d = new Date(iso)
  return {
    weekday: d.toLocaleDateString('en-GB', { weekday: 'long' }),
    full: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  }
}

/** Little whitewashed chapel-dome crowned by a heart, drawn in cobalt. */
function DomeEmblem() {
  return (
    <svg className="sb-opening__emblem" width="74" height="70" viewBox="0 0 74 70" aria-hidden="true">
      <path className="sb-emb sb-emb--fill" d="M15 44 C15 26 25 16 37 16 C49 16 59 26 59 44 Z" />
      <path className="sb-draw" pathLength="1" d="M15 44 C15 26 25 16 37 16 C49 16 59 26 59 44" />
      <path className="sb-draw" pathLength="1" d="M10 44 H64 M13 44 V64 H61 V44" />
      <path className="sb-draw" pathLength="1" d="M31 64 V54 C31 50 34 48 37 48 C40 48 43 50 43 54 V64" />
      <path className="sb-draw" pathLength="1" d="M37 15 V9" />
      <path
        className="sb-emb sb-emb--heart"
        d="M37 9 C35 6.2 31.6 6.4 31.6 3.6 C31.6 1.6 34.4 0.6 37 3 C39.6 0.6 42.4 1.6 42.4 3.6 C42.4 6.4 39 6.2 37 9Z"
      />
    </svg>
  )
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate } = data
  const media = ctx.media
  const gate = (ctx.options.gate as 'tap' | 'none' | undefined) ?? 'tap'
  const needsTap = gate === 'tap'
  const long = formatLongDate(weddingDate)

  const sectionRef = useRef<HTMLElement>(null)
  const coverRef = useRef<HTMLDivElement>(null)
  const doorRef = useRef<HTMLDivElement>(null)
  const opening = useRef(false)
  const revealTl = useRef<gsap.core.Timeline | null>(null)
  const [opened, setOpened] = useState(!needsTap)

  // The painting glimpsed through the door.
  const doorwayImage = media?.type === 'image' ? media.src : media?.poster
  const doorwayStyle = doorwayImage ? { backgroundImage: `url(${doorwayImage})` } : undefined

  // Lock scroll until the invitation is opened.
  useEffect(() => {
    if (!needsTap) return
    ctx.scroll.stop()
    return () => ctx.scroll.start()
  }, [needsTap, ctx.scroll])

  const { contextSafe } = useGSAP(
    () => {
      if (ctx.reducedMotion) return

      // Cover: the emblem draws itself, the names come into focus, then the blue door rises into place.
      if (needsTap) {
        gsap
          .timeline({ defaults: { ease: EASE.out } })
          .from('.sb-opening__emblem .sb-draw', { strokeDashoffset: 1, duration: 1.4, stagger: 0.12, ease: EASE.inOut }, 0.2)
          .from('.sb-opening__emblem .sb-emb', { opacity: 0, duration: 0.8, stagger: 0.1 }, 0.9)
          .from('.sb-opening__cover-invite', { opacity: 0, duration: 0.9 }, 0.6)
          .from('.sb-opening__cover-names', { opacity: 0, filter: 'blur(8px)', duration: 1.2, clearProps: 'filter' }, 0.8)
          .from('.sb-opening__cover-rule .sb-draw', { strokeDashoffset: 1, duration: 1.2, ease: EASE.inOut }, 1.2)
          .from('.sb-opening__cover-date', { opacity: 0, duration: 0.9 }, 1.5)
          .from('.sb-opening__door', { opacity: 0, y: 36, duration: 1.4 }, 1.2)
          .from('.sb-opening__cta', { opacity: 0, y: 10, duration: 0.8 }, 2.0)
      }

      // Main reveal in the sky band, played once the door opens (or on load without a gate).
      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      tl.from('.sb-opening__eyebrow', { opacity: 0, letterSpacing: '0.8em', duration: 1.4 }, 0)
        .from('.sb-opening__name--groom', { opacity: 0, filter: 'blur(12px)', scale: 1.05, duration: 1.4 }, 0.2)
        .from('.sb-opening__amp', { opacity: 0, scale: 0.5, duration: 1 }, 0.6)
        .from('.sb-opening__name--bride', { opacity: 0, filter: 'blur(12px)', scale: 1.05, duration: 1.4 }, 0.8)
        .from('.sb-opening__orn .sb-draw', { strokeDashoffset: 1, duration: 1.5, stagger: 0.1, ease: EASE.inOut }, 1.2)
        .from('.sb-opening__date', { opacity: 0, filter: 'blur(6px)', duration: 1.1 }, 1.6)
        .from('.sb-opening__hint', { opacity: 0, duration: 1 }, 2.4)
      tl.progress(0)
      revealTl.current = tl

      // A slow push into the painting, drifting toward the sea.
      gsap.fromTo(
        '.sb-opening__media .sb-media__inner',
        { scale: 1.04, xPercent: 0 },
        { scale: 1.13, xPercent: -2, duration: 26, ease: 'sine.inOut', yoyo: true, repeat: -1 },
      )

      if (!needsTap) {
        const t = window.setTimeout(() => tl.play(), 500)
        return () => window.clearTimeout(t)
      }
    },
    { scope: sectionRef, dependencies: [ctx.reducedMotion, needsTap, media?.src] },
  )

  const handleOpen = contextSafe(() => {
    if (opened || opening.current) return
    opening.current = true
    ctx.scroll.start()
    ctx.music.start()
    if (ctx.reducedMotion || !coverRef.current || !doorRef.current) {
      setOpened(true)
      return
    }

    // Walk through the doorway: scale the cover about the centre of the door.
    const coverBox = coverRef.current.getBoundingClientRect()
    const doorBox = doorRef.current.getBoundingClientRect()
    const originX = doorBox.left + doorBox.width / 2 - coverBox.left
    const originY = doorBox.top + doorBox.height / 2 - coverBox.top
    gsap.set(coverRef.current, { transformOrigin: `${originX}px ${originY}px` })

    gsap
      .timeline({ defaults: { ease: EASE.inOut }, onComplete: () => setOpened(true) })
      .to('.sb-opening__cta', { opacity: 0, y: 8, duration: 0.35, pointerEvents: 'none' }, 0)
      .to('.sb-opening__cover-top', { opacity: 0, y: -14, duration: 0.7 }, 0.1)
      .to('.sb-opening__leaf--l', { rotateY: 86, duration: 1.3, ease: 'power3.inOut' }, 0.25)
      .to('.sb-opening__leaf--r', { rotateY: -86, duration: 1.3, ease: 'power3.inOut' }, 0.25)
      .fromTo('.sb-opening__doorway', { scale: 1 }, { scale: 1.22, duration: 2, ease: 'power2.in' }, 0.25)
      .to('.sb-opening__door-frame', { boxShadow: '0 0 60px 20px rgba(255, 255, 255, 0.9)', duration: 1 }, 0.4)
      .to('.sb-opening__cover', { scale: 6.5, duration: 1.5, ease: 'power3.in' }, 1.0)
      .to('.sb-opening__cover', { opacity: 0, duration: 0.8, ease: 'power1.in' }, 1.75)
      .add(() => {
        revealTl.current?.play()
      }, 2.0)
  })

  return (
    <section ref={sectionRef} className="sb-section sb-opening" aria-label="Wedding invitation">
      {media ? (
        <MediaSlot
          className="sb-opening__media"
          media={{ ...media, overlay: 'none', slot: 'background' }}
          reducedMotion={ctx.reducedMotion}
          priority
        />
      ) : null}
      <div className="sb-opening__veil" />

      <div className={`sb-opening__content${!opened && ctx.reducedMotion ? ' is-veiled' : ''}`} aria-hidden={!opened}>
        <p className="sb-eyebrow sb-opening__eyebrow">Save the Date</p>
        <h1 className="sb-opening__names">
          <span className="sb-opening__name--groom sb-script">{couple.groomName}</span>
          <span className="sb-opening__amp">&amp;</span>
          <span className="sb-opening__name--bride sb-script">{couple.brideName}</span>
        </h1>
        <svg className="sb-opening__orn" width="220" height="18" viewBox="0 0 220 18" aria-hidden="true">
          <path className="sb-draw" pathLength="1" d="M2 9 C20 4 38 14 56 9 S 82 4 94 9" />
          <path className="sb-draw" pathLength="1" d="M110 2 L117 9 L110 16 L103 9 Z" />
          <path className="sb-draw" pathLength="1" d="M126 9 C138 4 164 14 182 9 S 206 4 218 9" />
        </svg>
        <p className="sb-opening__date">
          <span>{long.weekday}</span>
          <span className="sb-opening__date-full">{long.full}</span>
        </p>
      </div>

      {!opened ? (
        <div ref={coverRef} className="sb-opening__cover">
          <div className="sb-opening__stage">
            <div className="sb-opening__cover-top">
              <DomeEmblem />
              <p className="sb-opening__cover-meta sb-opening__cover-invite">Together with their families</p>
              <p className="sb-opening__cover-names sb-script">
                {couple.groomName}
                <span>&amp;</span>
                {couple.brideName}
              </p>
              <svg className="sb-opening__cover-rule" width="150" height="12" viewBox="0 0 150 12" aria-hidden="true">
                <path className="sb-draw" pathLength="1" d="M4 6 H62 M88 6 H146" />
                <path className="sb-draw" pathLength="1" d="M75 1 L80 6 L75 11 L70 6 Z" />
              </svg>
              <p className="sb-opening__cover-meta sb-opening__cover-date">{formatDotDate(weddingDate)}</p>
            </div>

            {/* The blue Santorini door — it swings open onto the painting. */}
            <div ref={doorRef} className="sb-opening__door" onClick={handleOpen} aria-hidden="true">
              <div className="sb-opening__door-frame" />
              <div className="sb-opening__doorway" style={doorwayStyle} />
              <div className="sb-opening__leaf sb-opening__leaf--l" />
              <div className="sb-opening__leaf sb-opening__leaf--r" />
            </div>

            <button type="button" className="sb-opening__cta" onClick={handleOpen} aria-label="Open the invitation">
              Open
            </button>
          </div>
        </div>
      ) : null}

      <div className="sb-opening__hint" aria-hidden="true">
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
    { sprite: 'bract', motion: 'fall', count: 7, size: [12, 20], opacity: [0.55, 0.9], zone: 'margins', color: 'dawn' },
    { sprite: 'gull', motion: 'drift', count: 3, size: [18, 28], opacity: [0.25, 0.45], zone: 'upper', color: 'textSoft' },
  ],
  Divider: OpeningDivider,
}

export default plugin

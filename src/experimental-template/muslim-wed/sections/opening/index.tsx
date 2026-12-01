/* Opening — the marble entrance film. Tap the monogram seal to open (starts the film and the music,
   unlocks scroll). Once the drapery settles (~5.8s) the Bismillah fades in once, top-centre, then the
   names land in the quiet band of the sage fresco wall, the arch rule draws and the date follows.
   Image mode: no gate, a slow push, the same reveal once the image has landed. */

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

/** The tap seal: a pressed gold-leaf wax seal carrying the couple's monogram inside a laurel ring. */
function MonogramSeal({ initials }: { initials: [string, string] }) {
  return (
    <svg className="mw-opening__seal" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="mw-seal-wax" cx="38%" cy="32%" r="72%">
          <stop offset="0" stopColor="#ecd59a" />
          <stop offset="0.45" stopColor="#c6a45e" />
          <stop offset="1" stopColor="#866830" />
        </radialGradient>
      </defs>
      <path
        d="M50 3 C58 3 61 7 67 8 C74 9 79 10 84 16 C89 22 88 27 92 33 C96 40 97 44 97 50 C97 57 93 61 92 67 C91 74 88 79 83 84 C77 89 72 88 66 92 C60 96 56 97 50 97 C43 97 39 93 33 92 C26 91 21 88 16 83 C11 77 12 72 8 66 C4 60 3 56 3 50 C3 43 7 39 8 33 C9 26 12 21 17 16 C23 11 28 12 34 8 C40 4 44 3 50 3Z"
        fill="url(#mw-seal-wax)"
      />
      <circle cx="50" cy="50" r="34" fill="none" stroke="#5a4318" strokeOpacity="0.45" strokeWidth="1.4" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#fbf3dc" strokeOpacity="0.55" strokeWidth="0.6" />
      {/* laurel sprigs meeting under the monogram */}
      <g fill="none" stroke="#5a4318" strokeOpacity="0.5" strokeWidth="0.9" strokeLinecap="round">
        <path d="M48 76 C38 74 29 66 26 55" />
        <path d="M52 76 C62 74 71 66 74 55" />
        <path d="M37 71 C34 72 31 71 30 68 C33 67 36 68 37 71Z M30 63 C27 63 25 61 25 58 C28 58 30 60 30 63Z" />
        <path d="M63 71 C66 72 69 71 70 68 C67 67 64 68 63 71Z M70 63 C73 63 75 61 75 58 C72 58 70 60 70 63Z" />
      </g>
      <text className="mw-opening__seal-mono" x="50" y="56" textAnchor="middle">
        {initials[0]}
        <tspan className="mw-opening__seal-amp" dx="1" dy="-1">&amp;</tspan>
        <tspan dx="1" dy="1">{initials[1]}</tspan>
      </text>
    </svg>
  )
}

function Opening({ data, ctx }: SectionProps) {
  const { couple, weddingDate } = data
  const media = ctx.media
  const isVideo = media?.type === 'video'
  const gate = (ctx.options.gate as 'tap' | 'none' | undefined) ?? (isVideo ? 'tap' : 'none')
  const revealAtSec = (ctx.options.revealAtSec as number | undefined) ?? 5.8
  const needsTap = gate === 'tap' && isVideo && !ctx.reducedMotion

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

  // Lock scroll until the invitation is opened.
  useEffect(() => {
    if (!needsTap) return
    ctx.scroll.stop()
    return () => ctx.scroll.start()
  }, [needsTap, ctx.scroll])

  const { contextSafe } = useGSAP(
    (_context, safe) => {
      if (ctx.reducedMotion) return

      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.out } })
      tl.from('.mw-opening__glow', { opacity: 0, scale: 0.85, duration: 2.2 }, 0)
        // the Bismillah: a calm fade, nothing else
        .from('.mw-opening__bismillah', { opacity: 0, duration: 2, ease: 'sine.out' }, 0.1)
        .from('.mw-opening__name--bride', { opacity: 0, filter: 'blur(12px)', scale: 1.04, duration: 1.5 }, 0.9)
        .from('.mw-opening__amp', { opacity: 0, scale: 0.7, duration: 1 }, 1.35)
        .from('.mw-opening__name--groom', { opacity: 0, filter: 'blur(12px)', scale: 1.04, duration: 1.5 }, 1.6)
        .from('.mw-opening__orn .mw-draw', { strokeDashoffset: 1, duration: 1.4, stagger: 0.1, ease: 'power2.inOut' }, 2.1)
        .from('.mw-opening__orn-pearl', { opacity: 0, scale: 0.5, transformOrigin: '50% 0%', duration: 1.1, ease: EASE.expo }, 2.4)
        .from('.mw-opening__date', { opacity: 0, letterSpacing: '0.7em', duration: 1.3 }, 2.6)
        .from('.mw-opening__hint', { opacity: 0, duration: 1 }, 3.4)
      revealTl.current = tl

      // Hide the pre-reveal state before first paint.
      tl.progress(0)

      if (!isVideo) {
        // Image mode: the same slow push the film makes, then the reveal once the image has landed.
        gsap.to('.mw-opening__media .mw-media__inner', { scale: 1.12, duration: 26, ease: 'none', yoyo: true, repeat: -1 })
        const img = sectionRef.current?.querySelector<HTMLImageElement>('.mw-media__el')
        const go = safe!(() => window.setTimeout(playReveal, 400))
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
    gsap.to('.mw-opening__cta', { opacity: 0, scale: 1.06, duration: 0.7, ease: 'power2.out', pointerEvents: 'none' })
    const video = videoRef.current
    if (!video) return playReveal()
    video.play().catch(playReveal)
    window.setTimeout(playReveal, (revealAtSec + 4) * 1000)
  })

  return (
    <section ref={sectionRef} className="mw-section mw-opening" aria-label="Wedding invitation">
      {media ? (
        <MediaSlot
          className="mw-opening__media"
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
      <div className="mw-opening__veil" aria-hidden="true" />
      <div className="mw-opening__glow" aria-hidden="true" />

      <div className="mw-opening__content">
        <p className="mw-arabic mw-opening__bismillah" lang="ar" dir="rtl">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <h1 className="mw-opening__names">
          <span className="mw-opening__name--bride">{couple.brideName}</span>
          <span className="mw-opening__amp">&amp;</span>
          <span className="mw-opening__name--groom">{couple.groomName}</span>
        </h1>
        {/* a slender modern arch springing from two rules, a pearl drop hanging in it */}
        <svg className="mw-opening__orn" width="220" height="30" viewBox="0 0 220 30" aria-hidden="true">
          <path className="mw-draw" pathLength="1" d="M0 24 H74" />
          <path className="mw-draw" pathLength="1" d="M146 24 H220" />
          <path className="mw-draw" pathLength="1" d="M82 24 V16 C82 9 96 4 110 1.5 C124 4 138 9 138 16 V24" />
          <path className="mw-draw mw-draw--fine" pathLength="1" d="M88 24 V17 C88 12 99 8 110 6 C121 8 132 12 132 17 V24" />
          <g className="mw-opening__orn-pearl">
            <path d="M110 6 V13" stroke="var(--mw-gold)" strokeWidth="0.6" />
            <ellipse cx="110" cy="16.5" rx="2.6" ry="3.4" fill="var(--mw-pearl)" stroke="var(--mw-gold)" strokeWidth="0.7" />
          </g>
          <circle cx="77" cy="24" r="1.4" className="mw-fill-gold" />
          <circle cx="143" cy="24" r="1.4" className="mw-fill-gold" />
        </svg>
        <p className="mw-opening__date">{formatDotDate(weddingDate)}</p>
      </div>

      {needsTap && !opened ? (
        <button type="button" className="mw-opening__cta" onClick={handleOpen} aria-label="Open the invitation">
          <span className="mw-opening__cta-seal">
            <MonogramSeal initials={[couple.brideName.charAt(0), couple.groomName.charAt(0)]} />
          </span>
          <span className="mw-opening__cta-text">Tap to open</span>
        </button>
      ) : null}

      <div className="mw-opening__hint" aria-hidden="true">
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
    { sprite: 'mukaish', motion: 'twinkle', count: 7, size: [8, 14], opacity: [0.25, 0.85], zone: 'margins', color: 'goldBright' },
    { sprite: 'gulab', motion: 'fall', count: 4, size: [12, 18], opacity: [0.5, 0.85], zone: 'margins', color: 'pearl' },
  ],
  Divider: OpeningDivider,
}

export default plugin

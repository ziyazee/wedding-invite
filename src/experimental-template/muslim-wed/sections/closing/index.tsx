/* Closing — last section, so no divider. Set over the rose-lined marble aisle (background slot):
   the text sits in the open sage wall above the drapes, the glowing doorway stays clear below.
   Animation: a slender arch draws and its pearl drop settles, the blessing lands word by word,
   the note focus-pulls in, the couple's sign-off glows in with the date and a closing dua. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import './closing.css'

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple } = data
  const blessing = data.blessing ?? 'May this union be blessed with love, mercy and togetherness.'
  const note =
    data.personalNote ?? 'Your presence is the greatest gift we could ask for. We look forward to celebrating with you.'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      drawOn('.mw-closing__arch .mw-draw', { trigger: '.mw-closing__arch', stagger: 0.12, duration: 1.6 })
      gsap.from('.mw-closing__pearl', {
        opacity: 0,
        scale: 0.4,
        transformOrigin: '50% 0%',
        duration: 1.2,
        delay: 0.9,
        ease: EASE.expo,
        scrollTrigger: { trigger: '.mw-closing__arch', start: 'top 85%', once: true },
      })
      reveal('.mw-closing__blessing .mw-word', { trigger: '.mw-closing__blessing', stagger: 0.05, duration: 1 })
      reveal('.mw-closing__note', { trigger: '.mw-closing__note' })
      gsap.from('.mw-closing__sign', {
        opacity: 0,
        letterSpacing: '0.18em',
        filter: 'blur(10px)',
        duration: 2,
        ease: EASE.expo,
        clearProps: 'filter',
        scrollTrigger: { trigger: '.mw-closing__sign', start: 'top 88%', once: true },
      })
      reveal('.mw-closing__date, .mw-closing__foot', { trigger: '.mw-closing__date', delay: 0.4, stagger: 0.2 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="mw-section mw-closing" aria-label="Closing">
      <div className="mw-closing__veil" aria-hidden="true" />
      <div className="mw-section__inner">
        <svg className="mw-closing__arch" width="140" height="64" viewBox="0 0 140 64" aria-hidden="true">
          <path className="mw-draw" pathLength="1" d="M14 62 V36 C14 22 42 9 70 3 C98 9 126 22 126 36 V62" />
          <path className="mw-draw mw-draw--fine" pathLength="1" d="M24 62 V38 C24 27 47 16 70 11 C93 16 116 27 116 38 V62" />
          <path className="mw-draw mw-draw--fine" pathLength="1" d="M0 62 H140" />
          <path className="mw-draw mw-draw--fine" pathLength="1" d="M70 11 C64 14 58 15 52 14 C57 10 64 10 70 11Z M70 11 C76 14 82 15 88 14 C83 10 76 10 70 11Z" />
          <g className="mw-closing__pearl">
            <path className="mw-draw mw-draw--fine" pathLength="1" d="M70 12 V30" />
            <ellipse className="mw-divider__pearl" cx="70" cy="35.5" rx="4" ry="5.2" />
          </g>
        </svg>

        <p className="mw-closing__blessing">
          <Words text={blessing} />
        </p>
        <p className="mw-closing__note">{note}</p>

        <p className="mw-closing__sign">
          {couple.brideName} <span className="mw-closing__amp">&amp;</span> {couple.groomName}
        </p>
        <p className="mw-closing__date">{formatLong(data.weddingDate)}</p>
        <p className="mw-closing__foot">With duas &amp; gratitude</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'gulab', motion: 'fall', count: 8, size: [12, 20], opacity: [0.45, 0.85], zone: 'full', color: 'pearl' },
    { sprite: 'crystal', motion: 'twinkle', count: 5, size: [8, 13], opacity: [0.3, 0.75], zone: 'upper', color: 'goldBright' },
    { sprite: 'mukaish', motion: 'twinkle', count: 5, size: [6, 10], opacity: [0.3, 0.75], zone: 'lower', color: 'lamp' },
  ],
}

export default plugin

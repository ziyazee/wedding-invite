/* Closing — golden hour through the cusped arch, a long water rill lined with urns of white roses.
   The wide arch leaves the sky open from y ≈ 6% to 60%; one composed stack sits there: the Sunnah
   marriage dua, its meaning, the names, the date, the blessing and the families' sign-off.
   Last section, so no divider.
   Animation: the scene eases back as it scrolls in, the dua settles as one block, names glow in,
   the blessing lines follow; a few gilt motes and first-evening stars twinkle in the sky. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { Arabic, khatamPath } from '../ornaments'
import './closing.css'

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple, dua } = data
  const blessing = data.blessing ?? 'May Allah bless our union'
  const signOff = data.signOff ?? 'With love and du\u2019as'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      const scene = ref.current?.parentElement?.querySelector('.sgn-media--background .sgn-media__el')
      if (scene) {
        gsap.fromTo(
          scene,
          { scale: 1.08 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'top top', scrub: 1 } },
        )
      }
      const st = { trigger: ref.current, start: 'top 45%', once: true }
      gsap.from('.sgn-closing__glow', { opacity: 0, scale: 0.8, duration: 2, ease: EASE.out, scrollTrigger: st })
      reveal('.sgn-closing__dua', { trigger: ref.current, start: 'top 45%', duration: 1.8, from: { filter: 'blur(10px)', scale: 0.985 } })
      reveal('.sgn-closing__meaning', { trigger: ref.current, start: 'top 45%', delay: 0.5 })
      gsap.from('.sgn-closing__rule .sgn-draw', { strokeDashoffset: 1, duration: 1.4, delay: 0.8, ease: 'power2.inOut', scrollTrigger: st })
      gsap.from('.sgn-closing__names', {
        opacity: 0,
        letterSpacing: '0.12em',
        filter: 'blur(10px)',
        duration: 2,
        delay: 1,
        ease: EASE.expo,
        clearProps: 'filter',
        scrollTrigger: st,
      })
      reveal('.sgn-closing__date', { trigger: ref.current, start: 'top 45%', delay: 1.5 })
      reveal('.sgn-closing__blessing, .sgn-closing__sign', { trigger: ref.current, start: 'top 45%', delay: 1.9, stagger: 0.18 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sgn-section sgn-closing" aria-label="Closing">
      <div className="sgn-closing__sky">
        <span className="sgn-closing__glow" aria-hidden="true" />
        {dua ? (
          <>
            <Arabic text={dua.arabic} className="sgn-closing__dua" />
            <p className="sgn-closing__meaning">{dua.translation}</p>
          </>
        ) : null}
        <svg className="sgn-closing__rule" width="150" height="12" viewBox="0 0 150 12" aria-hidden="true">
          <path className="sgn-draw" pathLength="1" d="M4 6 H60 M90 6 H146" />
          <path className="sgn-draw" pathLength="1" d={khatamPath(6, 75, 6)} />
        </svg>
        <p className="sgn-closing__names">
          {couple.brideName} <span>&amp;</span> {couple.groomName}
        </p>
        <p className="sgn-closing__date">{formatLong(data.weddingDate)}</p>
        <p className="sgn-closing__blessing">{blessing}</p>
        <p className="sgn-closing__sign">{signOff}</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'gilt-mote', motion: 'twinkle', count: 8, size: [8, 14], opacity: [0.3, 0.85], zone: 'upper', color: 'jasmine' },
    { sprite: 'shamsa-star', motion: 'twinkle', count: 3, size: [9, 13], opacity: [0.2, 0.6], zone: 'upper', color: 'goldDeep' },
    { sprite: 'jasmine', motion: 'drift', count: 5, size: [11, 16], opacity: [0.6, 0.95], zone: 'lower', color: 'jasmine' },
  ],
}

export default plugin

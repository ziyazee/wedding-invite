import { useRef } from 'react'
import { gsap, useGSAP } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { useDepthParallax } from '../../core/useDepthParallax'
import screen from '../../assets/generated/opening-screen.webp'
import OpeningDivider from './Divider'
import './opening.css'

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
})

function Opening({ data, ctx }: SectionProps) {
  const root = useRef<HTMLElement>(null)
  useDepthParallax(root, 'opening', ctx.reducedMotion)

  useGSAP(() => {
    if (ctx.reducedMotion) return
    const reveal = gsap.timeline({ defaults: { ease: 'power2.out' } })
    reveal
      .from('.an-opening__label', { opacity: 0, duration: 0.7 })
      .from('.an-opening__name', { opacity: 0, scale: 0.985, duration: 1, stagger: 0.18 }, 0.12)
      .from('.an-opening__join', { opacity: 0, duration: 0.7 }, 0.35)
      .from('.an-opening__date', { opacity: 0, duration: 0.8 }, 0.65)
  }, { scope: root, dependencies: [ctx.reducedMotion], revertOnUpdate: true })

  return (
    <section className="an-section an-opening" ref={root} aria-labelledby="an-invited-names">
      <div className="an-opening__art" aria-hidden="true">
        <img className="an-opening__painting" data-an-depth="far" src={ctx.media?.src}
          fetchPriority="high" decoding="async" alt="" />
        <img className="an-opening__screen" data-an-depth="near" src={screen}
          fetchPriority="high" decoding="async" alt="" />
      </div>
      <div className="an-opening__lettering">
        <p className="an-opening__label">The Nikah of</p>
        <h1 id="an-invited-names" className="an-opening__names">
          <span className="an-opening__name">{data.couple.groomName}</span>
          <span className="an-opening__join">&amp;</span>
          <span className="an-opening__name">{data.couple.brideName}</span>
        </h1>
        <time className="an-opening__date" dateTime={data.weddingDate}>
          {dateFormatter.format(new Date(data.weddingDate))}
        </time>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'opening',
  Component: Opening,
  media: 'self',
  Divider: OpeningDivider,
  particles: [
    { sprite: 'glint', motion: 'twinkle', count: 4, size: [4, 8], opacity: [0.15, 0.48], zone: 'lower', color: 'lamp' },
  ],
}

export default plugin

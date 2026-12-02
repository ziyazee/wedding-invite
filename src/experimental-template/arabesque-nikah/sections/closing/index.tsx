import { useRef } from 'react'
import { gsap, useGSAP } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { useDepthParallax } from '../../core/useDepthParallax'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import supper from '../../assets/generated/closing-supper.webp'
import linen from '../../assets/generated/closing-linen.webp'
import './closing.css'

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata',
})

function Closing({ data, ctx }: SectionProps) {
  const root = useRef<HTMLElement>(null)
  useDepthParallax(root, 'closing', ctx.reducedMotion)
  const sectionId = useCatalogSection('closing')
  const { couple } = data
  const names = data.brideFirst
    ? `${couple.brideName} & ${couple.groomName}`
    : `${couple.groomName} & ${couple.brideName}`

  useGSAP(() => {
    if (ctx.reducedMotion || !root.current) return
    const signing = gsap.timeline({
      scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
      defaults: { ease: 'power2.out' },
    })
    signing
      .from('.an-farewell__vine path', { strokeDashoffset: 1, duration: 1.1, stagger: 0.09 })
      .from('.an-farewell__blessing', { opacity: 0, duration: 1 }, 0.24)
      .from('.an-farewell__signature', { opacity: 0, scale: 0.985, duration: 0.9 }, 0.55)
      .from('.an-farewell__date', { opacity: 0, duration: 0.7 }, 0.7)
  }, { scope: root, dependencies: [ctx.reducedMotion], revertOnUpdate: true })

  return (
    <section ref={root} className="an-section an-farewell" aria-label="Closing blessing" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="an-farewell__painting" aria-hidden="true">
        <img className="an-farewell__supper" data-an-depth="far" src={supper} alt="" loading="lazy" decoding="async" />
        <img className="an-farewell__linen" data-an-depth="near" src={linen} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="an-farewell__letter">
        <svg className="an-farewell__vine" viewBox="0 0 100 36" aria-hidden="true">
          <path className="an-draw" pathLength="1" d="M48 28 C32 28 23 18 10 16 C20 10 34 13 40 23 M40 23 C25 8 34 5 34 5 C43 9 44 19 48 28" />
          <path className="an-draw" pathLength="1" d="M52 28 C68 28 77 18 90 16 C80 10 66 13 60 23 M60 23 C75 8 66 5 66 5 C57 9 56 19 52 28" />
        </svg>
        {data.blessing && <p className="an-farewell__blessing"><CatalogText field="closing.blessing" label="Blessing">{data.blessing}</CatalogText></p>}
        <p className="an-farewell__signature"><CatalogText field="closing.names" label="Couple names">{names}</CatalogText></p>
        <time className="an-farewell__date" dateTime={data.weddingDate}>
          <CatalogText field="closing.date" label="Wedding date">{dateFormatter.format(new Date(data.weddingDate))}</CatalogText>
        </time>
        {data.personalNote && <p className="an-farewell__note">{data.personalNote}</p>}
        {data.notes?.map(note => (
          <p key={note.id} className="an-farewell__note">
            {note.label}: <CatalogText field={`closing.${note.id}`} label={note.label}>{note.text}</CatalogText>
          </p>
        ))}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  media: 'self',
  Component: Closing,
  particles: [
    { sprite: 'brass', motion: 'twinkle', count: 3, size: [4, 7], opacity: [0.12, 0.4], zone: 'lower', color: 'lamp' },
  ],
}

export default plugin

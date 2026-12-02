/* Closing — Golden Prabhatham sunrise arrival over Kerala's emerald paddies and backwaters.
   The nocturnal journey resolves into warm morning daylight. Copy rests cleanly inside the measured
   golden-ivory sunrise sky quiet band (13–46% Y, luminance 213–232) in deep carved rosewood ink. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useDepthParallax } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import dawnBackwaterSrc from '../../assets/generated/closing-dawn-backwater.jpg'
import './closing.css'

function formatClosingDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple, weddingDate } = data
  const sectionId = useCatalogSection('closing')
  const notesSection = useCatalogSection('closing-notes')
  const names = data.brideFirst
    ? `${couple.brideName} & ${couple.groomName}`
    : `${couple.groomName} & ${couple.brideName}`
  const bg = ctx.media?.src ?? dawnBackwaterSrc
  const alt =
    ctx.media?.alt ??
    'Golden morning sunrise over Kerala emerald rice paddies and winding backwaters framed by jasmine garlands and a lit nilavilakku'

  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.to('.kd-closing__shimmer', {
        xPercent: 10,
        opacity: 0.55,
        duration: 4.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      reveal('.kd-closing__eyebrow', { trigger: ref.current, duration: 1.05 })
      drawOn('.kd-closing__rule .kd-draw', { trigger: ref.current, delay: 0.2, duration: 1.3 })
      reveal('.kd-closing__blessing, .kd-closing__sign, .kd-closing__date', {
        trigger: ref.current,
        delay: 0.35,
        stagger: 0.15,
        duration: 1.15,
      })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <>
    <footer ref={ref} className="kd-section kd-closing" aria-label="Closing blessing" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <img
        className="kd-closing__layer kd-depth"
        data-depth="0.11"
        src={bg}
        alt={alt}
        width="900"
        height="1600"
        loading="lazy"
        decoding="async"
      />

      <div className="kd-closing__water" aria-hidden="true">
        <span className="kd-closing__shimmer" />
      </div>

      <div className="kd-closing__inner">
        <p className="kd-malayalam kd-closing__eyebrow" lang="ml">മംഗളാശംസകളോടെ</p>
        <svg className="kd-closing__rule" width="164" height="16" viewBox="0 0 164 16" aria-hidden="true">
          <path className="kd-draw" pathLength="1" d="M8 8 H68" />
          <path className="kd-draw" pathLength="1" d="M82 2 L88 8 L82 14 L76 8 Z" />
          <path className="kd-draw" pathLength="1" d="M96 8 H156" />
        </svg>

        {data.blessing ? (
          <p className="kd-closing__blessing">
            &ldquo;<CatalogText field="closing.blessing" label="Blessing">{data.blessing}</CatalogText>&rdquo;
          </p>
        ) : null}

        <p className="kd-closing__sign">
          <CatalogText field="closing.names" label="Couple names">{names}</CatalogText>
        </p>
        <p className="kd-closing__date"><CatalogText field="closing.date" label="Wedding date">{formatClosingDate(weddingDate)}</CatalogText></p>
      </div>
    </footer>
    {data.notes?.length ? (
      <section className="kd-closing__notes" aria-label="Notes" {...(notesSection ? { 'data-invite-section': notesSection } : {})}>
        {data.notes.map(note => (
          <p key={note.id} className="kd-closing__note">
            <span className="kd-closing__note-label">{note.label}</span>
            <CatalogText field={`closing.${note.id}`} label={note.label}>{note.text}</CatalogText>
          </p>
        ))}
      </section>
    ) : null}
    </>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  media: 'self',
  particles: [
    { sprite: 'kanikkonna', motion: 'drift', count: 6, size: [11, 16], opacity: [0.38, 0.78], zone: 'margins', color: 'gold' },
    { sprite: 'thamara', motion: 'float', count: 5, size: [11, 16], opacity: [0.35, 0.72], zone: 'lower', color: 'lotus' },
    { sprite: 'sparkle', motion: 'twinkle', count: 10, size: [8, 13], opacity: [0.3, 0.8], zone: 'lower', color: 'lamp' },
  ],
}

export default plugin

/* Closing — "Ashirwad": the last look out of a palace jharokha over the sarovar at nightfall, with
   deepdaan lamps drifting on the water. The English blessing and the elders' sign-off sit on silk
   above the scene; inside the arch window (clear sky at about 14–46% of the painting) the Mangalam
   benediction stands above the couple's names. Two painted planes: the far sky and water lag the
   frame; the frame's soffit and sill overlap the far plate's edges so the lag never shows a seam.
   Last section, so no divider. Animation: blessing word by word, benediction lines focus in,
   lotus rule draws, names glow in. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import farSrc from '../../assets/generated/closing-far-sky-kund.jpg'
import nearSrc from '../../assets/generated/closing-near-jharokha.webp'
import './closing.css'

const MANGALAM = ['मंगलं भगवान् विष्णुः', 'मंगलं गरुडध्वजः ।', 'मंगलं पुण्डरीकाक्षो', 'मंगलायतनो हरिः ॥']

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  useDepthParallax(sceneRef, ctx.reducedMotion)
  const { couple } = data
  const blessing = data.blessing ?? 'May this union be blessed with love, dharma and togetherness.'
  const note = data.personalNote ?? 'Your presence and blessings are our greatest gift.'
  const sectionId = useCatalogSection('closing')
  const [first, second] = data.brideFirst ? [couple.brideName, couple.groomName] : [couple.groomName, couple.brideName]

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.rh-closing__blessing .rh-word', { trigger: '.rh-closing__blessing', stagger: 0.05, duration: 0.9 })
      reveal('.rh-closing__note, .rh-closing__elders > *', { trigger: '.rh-closing__note', stagger: 0.14, delay: 0.3 })
      reveal('.rh-closing__mangalam span', { trigger: sceneRef.current, start: 'top 55%', stagger: 0.22, duration: 1.2 })
      drawOn('.rh-closing__rule .rh-draw', { trigger: sceneRef.current, start: 'top 45%', stagger: 0.1, duration: 1.4, delay: 0.8 })
      gsap.from('.rh-closing__sign', {
        opacity: 0, letterSpacing: '0.18em', filter: 'blur(10px)', duration: 2, ease: EASE.expo, clearProps: 'filter',
        scrollTrigger: { trigger: '.rh-closing__sign', start: 'top 82%', once: true },
      })
      reveal('.rh-closing__date', { trigger: '.rh-closing__sign', start: 'top 82%', delay: 0.6 })
      gsap.to('.rh-closing__glow', { opacity: 0.9, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="rh-section rh-closing" aria-label="Closing" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="rh-closing__prelude">
        <p className="rh-closing__blessing">
          {sectionId ? <CatalogText field="closing.blessing" label="Blessing">{blessing}</CatalogText> : <Words text={blessing} />}
        </p>
        <p className="rh-closing__note">{note}</p>
        <div className="rh-closing__elders">
          <p className="rh-closing__darshan rh-deva" lang="hi">दर्शनाभिलाषी एवं स्नेहाकांक्षी</p>
          <p className="rh-closing__families">Eagerly awaiting you, with love from both our families</p>
        </div>
      </div>

      <div ref={sceneRef} className="rh-closing__scene" data-depth-origin="center" data-depth-clamp="480">
        <img className="rh-closing__far rh-depth" data-depth="0.2" src={farSrc} alt="" width={1080} height={1920} loading="lazy" decoding="async" />
        <img className="rh-closing__near rh-depth" data-depth="0.04" src={nearSrc} alt="" width={1080} height={1920} loading="lazy" decoding="async" />
        <div className="rh-closing__glow" aria-hidden="true" />
        <div className="rh-closing__inner rh-depth" data-depth="-0.02">
          <p className="rh-closing__mangalam rh-deva" lang="sa">
            {MANGALAM.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <svg className="rh-closing__rule" viewBox="0 0 160 18" width="160" height="18" aria-hidden="true">
            <path className="rh-draw" pathLength="1" d="M0 9 H60 M100 9 H160" />
            <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M80 1 C84 5 85 10 80 17 C75 10 76 5 80 1 Z M80 17 C76 15 71 12 69 7 C74 8 78 12 80 17 C82 12 86 8 91 7 C89 12 84 15 80 17" />
          </svg>
          <p className="rh-closing__sign">
            <CatalogText field="closing.first" label="First name">{first}</CatalogText> <span className="rh-closing__amp">&amp;</span> <CatalogText field="closing.second" label="Second name">{second}</CatalogText>
          </p>
          <p className="rh-closing__date"><CatalogText field="closing.date" label="Wedding date">{formatLong(data.weddingDate)}</CatalogText></p>
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'diya-mote', motion: 'rise', count: 9, size: [9, 15], opacity: [0.45, 0.85], zone: 'lower', color: 'lamp' },
    { sprite: 'padma-petal', motion: 'float', count: 5, size: [12, 18], opacity: [0.35, 0.65], zone: 'margins', color: 'lotus' },
    { sprite: 'akshat-spark', motion: 'twinkle', count: 5, size: [10, 15], opacity: [0.3, 0.6], zone: 'upper', color: 'goldBright' },
  ],
}

export default plugin

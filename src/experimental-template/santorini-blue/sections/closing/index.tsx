/* Closing — last section, so no divider. A drawn scallop shell with olive sprigs, the blessing and the
   note on the paper, then the terrace painting rises out of it with the couple's sign-off resting in
   its quiet sky (≈ 0–38% of the painting). Options: scene (image url for the painting).
   Animation: the shell draws itself, the blessing lands word by word, the painting slowly brightens and
   pushes in while the sign-off comes into focus. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { CatalogText, useCatalogSection } from '../../../../invitations/catalogText'
import './closing.css'

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple } = data
  const scene = ctx.options.scene as string | undefined
  const blessing = data.blessing ?? 'May your days be as bright as island sunlight, and your love as deep as the sea.'
  const note =
    data.personalNote ?? 'Your presence would be the greatest gift we could receive. We look forward to celebrating with you.'
  const sectionId = useCatalogSection('closing')
  const [first, second] = data.brideFirst ? [couple.brideName, couple.groomName] : [couple.groomName, couple.brideName]

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      drawOn('.sb-closing__shell .sb-draw', { trigger: '.sb-closing__shell', stagger: 0.1, duration: 1.5 })
      reveal('.sb-closing__blessing .sb-word', { trigger: '.sb-closing__blessing', stagger: 0.06, duration: 1 })
      reveal('.sb-closing__note', { trigger: '.sb-closing__note' })

      const st = { trigger: '.sb-closing__vista', start: 'top 75%', once: true }
      const tl = gsap.timeline({ scrollTrigger: st, defaults: { ease: EASE.out } })
      if (scene) {
        tl.from('.sb-closing__vista img', { scale: 1.12, opacity: 0, duration: 2.2, clearProps: 'transform' }, 0)
      }
      tl.from('.sb-closing__thanks', { opacity: 0, letterSpacing: '0.7em', duration: 1.4 }, 0.5)
        .from('.sb-closing__sign', { opacity: 0, filter: 'blur(10px)', scale: 1.06, duration: 1.8, ease: EASE.expo, clearProps: 'filter' }, 0.7)
        .from('.sb-closing__date', { opacity: 0, duration: 1.1 }, 1.3)
        .from('.sb-closing__foot', { opacity: 0, duration: 1 }, 1.6)
    },
    { scope: ref, dependencies: [ctx.reducedMotion, scene] },
  )

  return (
    <section ref={ref} className="sb-section sb-closing" aria-label="Closing" {...(sectionId ? { 'data-invite-section': sectionId } : {})}>
      <div className="sb-section__inner">
        <svg className="sb-closing__shell" width="110" height="78" viewBox="0 0 110 78" aria-hidden="true">
          <path className="sb-draw" pathLength="1" d="M55 62 C36 62 24 50 24 34 C24 20 38 10 55 10 C72 10 86 20 86 34 C86 50 74 62 55 62Z" />
          <path className="sb-draw" pathLength="1" d="M55 62 L55 10 M55 62 C46 48 42 30 44 12 M55 62 C64 48 68 30 66 12 M55 62 C38 52 30 38 30 22 M55 62 C72 52 80 38 80 22" />
          <path className="sb-draw" pathLength="1" d="M46 62 L50 70 H60 L64 62" />
          <path className="sb-draw" pathLength="1" d="M20 58 C12 54 6 46 4 36 M14 52 C8 52 4 48 3 44 C8 44 12 47 14 52Z M10 42 C5 40 3 35 4 31 C8 33 10 37 10 42Z" />
          <path className="sb-draw" pathLength="1" d="M90 58 C98 54 104 46 106 36 M96 52 C102 52 106 48 107 44 C102 44 98 47 96 52Z M100 42 C105 40 107 35 106 31 C102 33 100 37 100 42Z" />
        </svg>

        <p className="sb-closing__blessing">
          {sectionId ? <CatalogText field="closing.blessing" label="Blessing">{blessing}</CatalogText> : <Words text={blessing} />}
        </p>
        <p className="sb-body sb-closing__note">{note}</p>
      </div>

      <div className={`sb-closing__vista${scene ? '' : ' is-plain'}`}>
        {scene ? <img src={scene} alt="" width={720} height={1280} loading="lazy" decoding="async" /> : null}
        <div className="sb-closing__sky">
          <p className="sb-closing__thanks">With love &amp; gratitude</p>
          <p className="sb-closing__sign">
            <span className="sb-script"><CatalogText field="closing.first" label="First name">{first}</CatalogText></span>
            <span className="sb-closing__amp">&amp;</span>
            <span className="sb-script"><CatalogText field="closing.second" label="Second name">{second}</CatalogText></span>
          </p>
          <p className="sb-closing__date"><CatalogText field="closing.date" label="Wedding date">{formatLong(data.weddingDate)}</CatalogText></p>
          <p className="sb-closing__foot">See you by the sea</p>
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'sea-glint', motion: 'twinkle', count: 8, size: [10, 18], opacity: [0.3, 0.75], zone: 'lower', color: 'sea' },
    { sprite: 'gull', motion: 'drift', count: 3, size: [16, 26], opacity: [0.25, 0.45], zone: 'upper', color: 'textSoft' },
  ],
}

export default plugin

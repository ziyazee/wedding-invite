/* Palace Walk — Room II, the entrance hall. The invitation line and both families, on arch-topped
   alabaster panels that echo the doorways. */

import { useRef } from 'react'
import { useGSAP } from '../core/gsap'
import { reveal } from '../core/motion'
import type { WeddingData } from '../core/types'

export default function Hall({ data, reducedMotion }: { data: WeddingData; reducedMotion: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const c = data.couple

  useGSAP(
    () => {
      if (reducedMotion) return
      root.current?.querySelectorAll('.pw-panel').forEach((el) => reveal(el, { trigger: el, start: 'top 88%' }))
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  const families = [
    { name: c.brideFullName, label: c.brideParentLabel ?? 'Daughter of', parents: [c.brideFather, c.brideMother] },
    { name: c.groomFullName, label: c.groomParentLabel ?? 'Son of', parents: [c.groomFather, c.groomMother] },
  ]

  return (
    <div className="pw-hall" ref={root}>
      {data.heading && (
        <div className="pw-panel pw-panel--intro">
          <p>{data.heading}</p>
        </div>
      )}
      {families.map((f, i) => (
        <article className="pw-panel pw-panel--family" key={f.name}>
          <h2>{f.name}</h2>
          <p className="pw-panel__label">{f.label}</p>
          {f.parents.map((p) => (
            <p className="pw-panel__parent" key={p}>
              {p}
            </p>
          ))}
          {i === 0 && <span className="pw-panel__join" aria-hidden="true">&amp;</span>}
        </article>
      ))}
    </div>
  )
}

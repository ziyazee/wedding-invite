/* Palace Walk — Room III, the fountain courtyard. The countdown, floating over the pool. */

import { useRef } from 'react'
import { useGSAP } from '../core/gsap'
import { reveal } from '../core/motion'
import { pad2, useCountdown } from '../core/countdown'
import type { WeddingData } from '../core/types'

export default function Court({ data, reducedMotion }: { data: WeddingData; reducedMotion: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const left = useCountdown(data.weddingDate)

  useGSAP(
    () => {
      if (reducedMotion) return
      reveal('.pw-panel', { trigger: root.current, start: 'top 80%' })
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  const units = [
    { label: 'Days', value: String(left.days) },
    { label: 'Hours', value: pad2(left.hours) },
    { label: 'Minutes', value: pad2(left.minutes) },
    { label: 'Seconds', value: pad2(left.seconds) },
  ]

  return (
    <div className="pw-court" ref={root}>
      <div className="pw-panel pw-panel--count">
        <p className="pw-eyebrow">Until the Nikah</p>
        <dl className="pw-count">
          {units.map((u) => (
            <div key={u.label}>
              <dt>{u.label}</dt>
              <dd>{u.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

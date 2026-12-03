/* Closing — last section, so no divider. The strongest scene: a stone terrace between two pulled-back
   lace drapes, a misty lake, two swans making a heart. The blessing, names and date sit in the empty
   sky between the drapes; a short note rests on the ivory above the scene.
   Placement (artwork measured at 390x693 for the 9:16 plate): the sky is empty from 12% to 52% of the
   plate height and between roughly 19% and 78% of its width; the swans sit at 66%, the balustrade at 76%.
   Animation: a small heart draws itself, the blessing lands word by word, the names blur-focus in, the
   plate pushes in slowly and the water ripples under the swans. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, Words, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import scene from '../../assets/generated/closing-terrace.jpg'
import './closing.css'

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple } = data
  const blessing = data.blessing ?? 'Two hearts, one story, and a lifetime of afternoons by the water.'
  const note =
    data.personalNote ?? 'Your presence is the loveliest gift we could ask for. We cannot wait to celebrate with you.'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sw-closing__note', { trigger: '.sw-closing__note', start: 'top 90%' })
      gsap.fromTo(
        '.sw-closing__img',
        { scale: 1.07 },
        { scale: 1, ease: 'none', transformOrigin: '50% 100%', scrollTrigger: { trigger: '.sw-closing__scene', start: 'top 90%', end: 'bottom 60%', scrub: 0.8 } },
      )
      drawOn('.sw-closing__heart .sw-draw', { trigger: '.sw-closing__heart', stagger: 0.2, duration: 1.6, start: 'top 80%' })
      reveal('.sw-closing__blessing .sw-word', { trigger: '.sw-closing__blessing', start: 'top 80%', stagger: 0.06, duration: 1 })
      gsap.from('.sw-closing__sign', {
        opacity: 0,
        letterSpacing: '0.12em',
        filter: 'blur(10px)',
        duration: 2,
        ease: EASE.expo,
        clearProps: 'filter',
        scrollTrigger: { trigger: '.sw-closing__sign', start: 'top 82%', once: true },
      })
      reveal('.sw-closing__date', { trigger: '.sw-closing__date', start: 'top 82%', delay: 0.4 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sw-section sw-closing" aria-label="Closing">
      <p className="sw-closing__note">{note}</p>

      <div className="sw-closing__scene" aria-hidden="true">
        <img className="sw-closing__img" src={scene} alt="" loading="lazy" decoding="async" />
        <span className="sw-closing__ripple sw-closing__ripple--a" />
        <span className="sw-closing__ripple sw-closing__ripple--b" />
      </div>

      <div className="sw-closing__text">
        <svg className="sw-closing__heart" viewBox="0 0 40 34" aria-hidden="true">
          <path className="sw-draw" pathLength="1" d="M20 31 C8 22 3 15 3 10 C3 5 7 2.4 11 2.4 C15 2.4 18 5 20 8.6 C22 5 25 2.4 29 2.4 C33 2.4 37 5 37 10 C37 15 32 22 20 31Z" />
          <path className="sw-draw sw-draw--blue" pathLength="1" d="M20 25 C13 19.6 9.6 15 9.6 11.6" />
        </svg>
        <p className="sw-closing__blessing">
          <Words text={blessing} />
        </p>
        <p className="sw-closing__sign">
          <span>{couple.groomName}</span>
          <i>and</i>
          <span>{couple.brideName}</span>
        </p>
        <p className="sw-closing__date">{formatLong(data.weddingDate)}</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'petal', motion: 'fall', count: 7, size: [11, 18], opacity: [0.4, 0.75], zone: 'margins', color: 'blush' },
    { sprite: 'forgetmenot', motion: 'float', count: 5, size: [10, 15], opacity: [0.45, 0.85], zone: 'lower', color: 'mist' },
  ],
}

export default plugin

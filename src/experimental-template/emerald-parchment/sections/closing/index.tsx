/* Closing — "The lamp in the window". A carved teak jali window at the foot of a quiet olive
   wall, a pierced brass lantern hanging in its open 8-point star, the last light over the palms
   beyond. On the plain wall above, the Prophetic marriage dua in Arabic, its transliteration and
   meaning, then the couple and the families' sign-off. Last section, so no divider.
   Animation: the khatam seal draws, the dua focuses in as one line (Arabic is never split),
   names soften in, the lantern in the window kindles and breathes. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import sceneSrc from '../../assets/generated/closing-lattice-window.jpg'
import './closing.css'

const DUA = 'بَارَكَ ٱللَّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ'
const DUA_LATIN = 'Bārakallāhu lakumā wa bāraka ʿalaykumā wa jamaʿa baynakumā fī khayr'
const DUA_MEANING = 'May Allah bless you both, shower His blessings upon you both, and unite you both in goodness.'

function formatLong(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Closing({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { couple } = data
  const note =
    data.personalNote ?? 'Your presence and your duas are the greatest gifts we could ask for.'

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      drawOn('.ep-closing__seal .ep-draw', { trigger: '.ep-closing__seal', stagger: 0.1, duration: 1.6 })
      gsap.from('.ep-closing__dua', {
        opacity: 0, filter: 'blur(10px)', scale: 0.97, duration: 2, ease: EASE.expo, clearProps: 'filter',
        scrollTrigger: { trigger: '.ep-closing__dua', start: 'top 86%', once: true },
      })
      reveal('.ep-closing__latin, .ep-closing__meaning', { trigger: '.ep-closing__latin', stagger: 0.2, delay: 0.3 })
      gsap.from('.ep-closing__names > *', {
        opacity: 0, filter: 'blur(10px)', duration: 1.8, stagger: 0.3, ease: EASE.expo, clearProps: 'filter',
        scrollTrigger: { trigger: '.ep-closing__names', start: 'top 88%', once: true },
      })
      reveal('.ep-closing__date, .ep-closing__note, .ep-closing__foot', { trigger: '.ep-closing__date', stagger: 0.18 })

      const scene = { trigger: '.ep-closing__scenewrap', start: 'top 70%', once: true }
      gsap.from('.ep-closing__scene', { opacity: 0, scale: 1.04, duration: 2.4, ease: EASE.out, scrollTrigger: scene })
      gsap.from('.ep-closing__glow', { opacity: 0, duration: 2, delay: 0.8, ease: EASE.out, scrollTrigger: scene })
      gsap.to('.ep-closing__glow', { scale: 1.12, opacity: 0.7, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 3 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="ep-section ep-closing" aria-label="Closing">
      <div className="ep-closing__scenewrap" aria-hidden="true">
        <img className="ep-closing__scene" src={sceneSrc} alt="" width={720} height={1280} loading="lazy" decoding="async" />
        <span className="ep-closing__glow" />
      </div>

      <div className="ep-section__inner ep-closing__inner">
        <svg className="ep-closing__seal" viewBox="0 0 80 80" aria-hidden="true">
          <path className="ep-draw" pathLength="1" d="M40 6 L50 16 L64 16 L64 30 L74 40 L64 50 L64 64 L50 64 L40 74 L30 64 L16 64 L16 50 L6 40 L16 30 L16 16 L30 16 Z" />
          <path className="ep-draw" pathLength="1" d="M40 18 L46 30 L58 26 L54 38 L62 40 L54 42 L58 54 L46 50 L40 62 L34 50 L22 54 L26 42 L18 40 L26 38 L22 26 L34 30 Z" />
          <circle className="ep-fill-gold" cx="40" cy="40" r="3" />
        </svg>

        <p className="ep-closing__dua ep-arabic" lang="ar" dir="rtl">{DUA}</p>
        <p className="ep-closing__latin">{DUA_LATIN}</p>
        <p className="ep-closing__meaning">{DUA_MEANING}</p>

        <svg className="ep-starrule ep-closing__rule" width="160" height="16" viewBox="0 0 160 16" aria-hidden="true">
          <path className="ep-draw" pathLength="1" d="M2 8 H62 M98 8 H158 M68 8 L80 2 L92 8 L80 14 Z" />
        </svg>

        <p className="ep-closing__names">
          <span>{couple.brideName}</span>
          <span className="ep-closing__amp">&amp;</span>
          <span>{couple.groomName}</span>
        </p>
        <p className="ep-closing__date">{formatLong(data.weddingDate)}</p>
        <p className="ep-closing__note">{note}</p>
        <p className="ep-closing__foot">With love and gratitude,<br />the families of the bride and groom</p>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'closing',
  Component: Closing,
  particles: [
    { sprite: 'star', motion: 'twinkle', count: 7, size: [6, 11], opacity: [0.25, 0.7], zone: 'upper', color: 'goldBright' },
    { sprite: 'mote', motion: 'rise', count: 8, size: [4, 8], opacity: [0.25, 0.6], zone: 'lower', color: 'dawn' },
  ],
}

export default plugin

import type { RefObject } from 'react'
import { gsap, useGSAP } from './gsap'

type Scene = 'opening' | 'closing'

const depth = {
  opening: { far: 30, near: 90, start: 'top top', end: 'bottom top' },
  closing: { far: 16, near: 40, start: 'top bottom', end: 'bottom bottom' },
} as const

/** Both planes use a single progress value. Text remains in normal document flow. */
export function useDepthParallax(
  root: RefObject<HTMLElement | null>,
  scene: Scene,
  reducedMotion: boolean,
) {
  useGSAP(() => {
    if (reducedMotion || !root.current) return
    const { far, near, start, end } = depth[scene]
    const movement = gsap.timeline({
      defaults: { ease: 'none', duration: 1 },
      scrollTrigger: { trigger: root.current, start, end, scrub: true },
    })
    movement
      .fromTo('[data-an-depth="far"]', { y: 0 }, { y: far }, 0)
      .fromTo('[data-an-depth="near"]', { y: 0 }, { y: -near }, 0)
  }, { scope: root, dependencies: [scene, reducedMotion], revertOnUpdate: true })
}

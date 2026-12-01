import { useEffect, useMemo, useRef } from 'react'
import type { ScrollApi } from './contract'

export function useScroll(reducedMotion: boolean): ScrollApi {
  const previousOverflow = useRef<string | null>(null)
  const controls = useMemo<ScrollApi>(() => ({
    stop() {
      if (previousOverflow.current !== null) return
      previousOverflow.current = document.documentElement.style.overflowY
      document.documentElement.style.overflowY = 'hidden'
    },
    start() {
      if (previousOverflow.current === null) return
      document.documentElement.style.overflowY = previousOverflow.current
      previousOverflow.current = null
    },
    scrollTo(target) {
      const behavior = reducedMotion ? 'instant' : 'smooth'
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior })
        return
      }
      const element = typeof target === 'string' ? document.querySelector(target) : target
      element?.scrollIntoView({ behavior })
    },
  }), [reducedMotion])
  useEffect(() => controls.start, [controls])
  return controls
}

import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import { eventEpoch } from './pearlFields'

/** Seconds between elements that reveal together (the hero uses 0.55). */
const REVEAL_STEP = 0.22

/** Arms the `[data-rise]` reveal pattern: elements start offset and settle once
 * they enter the viewport. One IntersectionObserver for the whole invitation;
 * no scroll listeners or animation frames. Reduced-motion viewers get the
 * settled state immediately. */
export function usePearlReveal(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const root = ref.current
    if (!root || !enabled) return
    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-rise], [data-draw]'))
    if (!targets.length) return

    const reduced = typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach(element => element.classList.add('cd-in'))
      return
    }

    root.setAttribute('data-armed', '')
    // Elements that come into view together fade up one after another, top to
    // bottom, like the hero but quicker.
    const observer = new IntersectionObserver(entries => {
      entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        .forEach((entry, index) => {
          const element = entry.target as HTMLElement
          element.style.setProperty('--d', `${(index * REVEAL_STEP).toFixed(2)}s`)
          element.classList.add('cd-in')
          observer.unobserve(element)
        })
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 })
    targets.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [ref, enabled])
}

type CountdownPart = [number, string]

/** Seconds-resolution countdown to the earliest ceremony. */
export function usePearlCountdown(date: string | undefined, time: string | undefined, offset: string): CountdownPart[] {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const remaining = Math.max(0, eventEpoch(date, time, offset) - now) || 0
  const seconds = Math.floor(remaining / 1000)
  return [
    [Math.floor(seconds / 86400), 'Days'],
    [Math.floor(seconds / 3600) % 24, 'Hours'],
    [Math.floor(seconds / 60) % 60, 'Minutes'],
    [seconds % 60, 'Seconds'],
  ]
}

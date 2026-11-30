import { useCallback, useEffect, useRef, useState } from 'react'

/** Pearl's own background music, matching the source's behaviour: the track
 * starts when the envelope is opened (a real user gesture, so autoplay is
 * allowed), the control only appears once playback has begun, and the track
 * pauses while the tab is hidden.
 *
 * `muted === null` means "not started yet" and hides the button, exactly as the
 * authored design does. */
export function usePearlMusic(src: string | undefined, startOnFirstGesture = false) {
  const audio = useRef<HTMLAudioElement>(null)
  const [muted, setMuted] = useState<boolean | null>(null)
  const started = useRef(false)

  /** Called from the cover tap. Unmutes and plays; stays silent on rejection. */
  const start = useCallback(() => {
    const element = audio.current
    if (!element || !src || started.current) return
    started.current = true
    element.muted = false
    element.currentTime = 0
    element.play().then(() => setMuted(false)).catch(() => {
      // Playback refused: keep the control hidden rather than showing a
      // button that cannot do anything.
      started.current = false
    })
  }, [src])

  const toggle = useCallback(() => {
    const element = audio.current
    if (!element) return
    element.muted = !element.muted
    setMuted(element.muted)
    if (!element.muted && element.paused) element.play().catch(() => {})
  }, [])

  // Pause while the tab is hidden so the track does not play unheard.
  useEffect(() => {
    const element = audio.current
    if (!element) return
    const onVisibility = () => {
      if (!started.current) return
      if (document.hidden) element.pause()
      else if (!element.muted) element.play().catch(() => {})
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      element.pause()
    }
  }, [])

  // A changed track resets the control to its pre-start state.
  useEffect(() => {
    started.current = false
    setMuted(null)
  }, [src])

  // When the cover is skipped (dashboard preview, published order opened past
  // the envelope) there is no tap to hang playback off, so the first gesture
  // anywhere on the page starts it instead.
  useEffect(() => {
    if (!startOnFirstGesture || !src) return
    const events: (keyof WindowEventMap)[] = ['click', 'touchend', 'keydown']
    const onGesture = () => start()
    events.forEach(event => window.addEventListener(event, onGesture, { once: true, capture: true }))
    return () => events.forEach(event => window.removeEventListener(event, onGesture, true))
  }, [startOnFirstGesture, src, start])

  return { audio, muted, start, toggle }
}

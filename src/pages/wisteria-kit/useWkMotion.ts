import { useEffect } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type OrientationPermission = { requestPermission?: () => Promise<'granted' | 'denied'> }

/** iOS only grants device tilt from inside a user gesture, so call this from the door tap. */
export function requestTiltPermission() {
  const DOE = (typeof window !== 'undefined' ? window.DeviceOrientationEvent : undefined) as unknown as
    | OrientationPermission
    | undefined
  if (DOE?.requestPermission) DOE.requestPermission().catch(() => {})
}

export function useWkMotion(rootRef: RefObject<HTMLElement | null>, opened: boolean) {
  useEffect(() => {
    const root = rootRef.current
    if (!opened || !root) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const coarse = window.matchMedia('(pointer: coarse)').matches
    const cleanups: Array<() => void> = []

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.wk-hero-art',
        { scale: 1.14 },
        { scale: 1.04, duration: 3.2, ease: 'power3.out', delay: 0.3 },
      )
      gsap.fromTo(
        '[data-wk-hero]',
        { y: 20, autoAlpha: 0, filter: 'blur(6px)' },
        { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power4.out', stagger: 0.12, delay: 1.2 },
      )

      const hero = root.querySelector<HTMLElement>('.wk-hero')
      if (hero) {
        gsap.to('.wk-hero-art', {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1.2 },
        })
        gsap.to('.wk-hero-copy', {
          yPercent: -18,
          autoAlpha: 0.15,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 },
        })

        const tilt = hero.querySelector<HTMLElement>('.wk-hero-tilt')
        const light = hero.querySelector<HTMLElement>('.wk-hero-light')
        if (tilt) {
          const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' })
          const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3.out' })
          const lx = light ? gsap.quickTo(light, 'xPercent', { duration: 1.2, ease: 'power3.out' }) : null
          const ly = light ? gsap.quickTo(light, 'yPercent', { duration: 1.2, ease: 'power3.out' }) : null
          const aim = (nx: number, ny: number) => {
            rx(ny * -4)
            ry(nx * 5)
            lx?.(nx * -8)
            ly?.(ny * -6)
          }
          if (!coarse) {
            const onMove = (e: PointerEvent) => {
              const r = hero.getBoundingClientRect()
              aim((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5)
            }
            const onLeave = () => aim(0, 0)
            hero.addEventListener('pointermove', onMove)
            hero.addEventListener('pointerleave', onLeave)
            cleanups.push(() => {
              hero.removeEventListener('pointermove', onMove)
              hero.removeEventListener('pointerleave', onLeave)
            })
          }
          const onOrient = (e: DeviceOrientationEvent) => {
            const nx = Math.max(-1, Math.min(1, (e.gamma ?? 0) / 30)) * 0.5
            const ny = Math.max(-1, Math.min(1, ((e.beta ?? 45) - 45) / 30)) * 0.5
            aim(nx, ny)
          }
          window.addEventListener('deviceorientation', onOrient)
          cleanups.push(() => window.removeEventListener('deviceorientation', onOrient))
        }
      }

      gsap.utils.toArray<HTMLElement>('[data-wk-reveal]').forEach(el => {
        gsap.fromTo(
          el,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 84%', once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-wk-group]').forEach(group => {
        gsap.fromTo(
          group.children,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: 'top 82%', once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('.wk-vine').forEach(el => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 50% 0% 50%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.6,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-wk-depth]').forEach(el => {
        const speed = Number(el.dataset.wkDepth || 0.12)
        gsap.fromTo(
          el,
          { y: () => window.innerHeight * speed * 0.5 },
          {
            y: () => window.innerHeight * speed * -0.5,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          },
        )
      })

      const pour = root.querySelector<HTMLElement>('.wk-pour')
      if (pour) {
        const path = pour.querySelector('.wk-pour-path')
        const vessel = pour.querySelector('.wk-vessel')
        const scrub = { trigger: pour, start: 'top 62%', end: 'bottom 70%', scrub: 1 }
        if (path) {
          gsap.fromTo(path, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: scrub })
        }
        if (vessel) {
          gsap.fromTo(vessel, { rotation: -6 }, { rotation: 10, ease: 'none', scrollTrigger: scrub })
        }
        ScrollTrigger.create({
          trigger: pour,
          start: 'top 75%',
          end: 'bottom 40%',
          toggleClass: { targets: pour, className: 'is-pouring' },
        })
        gsap.utils.toArray<HTMLElement>('[data-wk-ev]', pour).forEach(card => {
          gsap.fromTo(
            card,
            { y: 28, scale: 0.96, autoAlpha: 0 },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 82%', once: true },
            },
          )
          ScrollTrigger.create({
            trigger: card,
            start: 'top 62%',
            once: true,
            onEnter: () => card.classList.add('is-lit'),
          })
        })
      }
    }, root)

    const refresh = () => ScrollTrigger.refresh()
    const t = window.setTimeout(refresh, 700)
    window.addEventListener('load', refresh)
    root.querySelectorAll('img').forEach(img => {
      if (!img.complete) img.addEventListener('load', refresh, { once: true })
    })

    return () => {
      window.clearTimeout(t)
      window.removeEventListener('load', refresh)
      cleanups.forEach(fn => fn())
      ctx.revert()
    }
  }, [rootRef, opened])
}

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const viewportWidth = 390
const viewportHeight = 824

// Scroll only inside the miniature. scrollIntoView() could move the landing page too.
function positionSection(section: HTMLElement, doc: Document) {
  for (let parent = section.parentElement; parent; parent = parent.parentElement) {
    if (parent === doc.documentElement || parent === doc.body) continue
    if (parent.scrollHeight > parent.clientHeight && /auto|scroll|hidden/.test(doc.defaultView!.getComputedStyle(parent).overflowY)) {
      parent.scrollTop += section.getBoundingClientRect().top - parent.getBoundingClientRect().top
    }
  }
  doc.defaultView?.scrollBy({ top: section.getBoundingClientRect().top, behavior: 'instant' })
}

export default function CatalogScreen({ src, poster, title, seed }: {
  src: string; poster: string; title: string; seed?: number
}) {
  const host = useRef<HTMLSpanElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [started, setStarted] = useState(false)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = host.current
    if (!el) return
    const resize = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / viewportWidth)
    }
    resize()
    const size = new ResizeObserver(resize)
    size.observe(el)
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true)
        observer.disconnect()
      }
    }, { rootMargin: '80px' })
    observer.observe(el)
    return () => { size.disconnect(); observer.disconnect() }
  }, [])
  useEffect(() => {
    if (!started) return
    const opened = new WeakSet<Element>()
    let target: HTMLElement | undefined
    let attempts = 0
    const timer = window.setInterval(() => {
      if (++attempts >= 80) window.clearInterval(timer)
      let doc = frame.current?.contentDocument
      if (!doc) return
      // Some invitation designs render their scenes inside a second same-origin frame.
      const inner = doc.querySelector<HTMLIFrameElement>('#root iframe')
      if (inner?.contentDocument?.body && inner.contentDocument.querySelector('section, main, [data-scene]')) doc = inner.contentDocument
      const trigger = doc.querySelector<HTMLElement>('.sg-open-btn,.eg-open-btn,.rg-open,#tap-to-open,#tap-btn,#gate-btn,#gateOverlay,[class$="__entry-trigger"],button[aria-label^="Open the invitation" i],button[aria-label^="Open your invitation" i],button[aria-label*="open the wedding invitation" i]')
      if (trigger && !opened.has(trigger)) {
        opened.add(trigger)
        doc.querySelectorAll<HTMLMediaElement>('audio,video').forEach(media => { media.muted = true })
        trigger.click()
      }
      if (seed === undefined) return
      if (!target?.isConnected) {
        const sections = Array.from(doc.querySelectorAll<HTMLElement>('section, [data-invite-section], [data-scene]'))
          .filter(el => el.clientHeight >= 180 && el.getBoundingClientRect().top > 120 && !el.matches('[hidden]'))
        if (!sections.length) return
        target = sections[seed % sections.length]
      }
      positionSection(target, doc)
    }, 200)
    return () => window.clearInterval(timer)
  }, [started, src, seed])
  return <span className="catalog-rendered-screen" ref={host} aria-hidden="true">
    <img src={poster} alt="" loading="lazy"/>
    {started && scale > 0 && <iframe ref={frame} src={src} title={title} tabIndex={-1} allow="autoplay 'none'"
      style={{ width: viewportWidth, height: viewportHeight, transform: `scale(${scale})` }}/>}
  </span>
}

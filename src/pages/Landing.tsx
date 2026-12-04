import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import InvitationPreviewFrame from '../invitations/InvitationPreviewFrame'
import { invitationExample } from '../invitations/templateData'
import { designs } from '../invitations/model'
import CatalogScreen from '../invitations/CatalogScreen'
import { loadTemplateCatalog } from '../invitations/templateCatalog'
import type { InvitationTemplate } from '../invitations/templateCatalog'
import { TEMPLATE_INTRO_VIDEOS, TEMPLATE_INTRO_IMAGES } from '../lib/templateCardData'
import './Landing.css'
import './TemplateCarousel.css'
function LineIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    grid: 'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6z',
    lotus: 'M12 21C5 17 6 9 12 3c6 6 7 14 0 18ZM12 21C4 21 1 15 2 10c6 0 9 5 10 11Zm0 0c8 0 11-6 10-11-6 0-9 5-10 11Z',
    moon: 'M20 16A9 9 0 0 1 9 3a9 9 0 1 0 11 13Z',
    cross: 'M10 3h4v6h5v4h-5v9h-4v-9H5V9h5Z',
    ornament: 'M12 2 16 6 12 10 8 6ZM12 14l4 4-4 4-4-4ZM2 12l4-4 4 4-4 4ZM14 12l4-4 4 4-4 4Z',
    leaf: 'M4 22 19 3M9 16C2 13 2 8 4 4c6 3 7 6 5 12ZM12 12c-1-7 3-10 9-10 0 6-3 10-9 10ZM7 19c4-6 8-5 12-4-2 5-7 7-12 4Z',
    flower: 'M12 8C5-3 1 9 8 12c-11 5 1 13 4 4 5 10 13-1 4-4 10-5-1-13-4-4ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    crown: 'm3 7 5 5 4-9 4 9 5-5-3 12H6ZM6 22h12',
    mountain: 'M2 21 10 4l4 8 3-6 6 15ZM7 10l3 3 3-3',
    diamond: 'M3 4h18l3 6-12 14L0 10ZM0 10h24M8 4l-3 6 7 14 7-14-3-6M8 4h8',
    phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM11 19h2',
    heart: 'M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z',
    edit: 'm4 16-1 5 5-1L21 7l-5-5ZM14 4l5 5M12 22h10',
    photo: 'M3 3h18v18H3ZM3 17l6-6 5 5 3-3 4 4M16 7h.01',
    play: 'm7 3 14 9-14 9Z',
    previous: 'm15 5-7 7 7 7',
    next: 'm9 5 7 7-7 7',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.flower}/></svg>
}
function SearchIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg> }
function ButtonArrow() { return <svg className="button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg> }
function scrollToTemplates() {
  const target = document.getElementById('full-catalog')
  if (!target) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    target.scrollIntoView({ behavior: 'auto' })
    return
  }
  const start = window.scrollY
  const destination = Math.max(0, start + target.getBoundingClientRect().top - 20)
  const distance = destination - start
  const duration = Math.min(850, Math.max(500, Math.abs(distance) * 0.42))
  const startedAt = performance.now()
  const previousScrollBehavior = document.documentElement.style.scrollBehavior
  document.documentElement.style.scrollBehavior = 'auto'
  const animate = (now: number) => {
    const progress = Math.min(1, (now - startedAt) / duration)
    const eased = progress < 0.5
      ? 16 * progress ** 5
      : 1 - Math.pow(-2 * progress + 2, 5) / 2
    window.scrollTo(0, start + distance * eased)
    if (progress < 1) requestAnimationFrame(animate)
    else document.documentElement.style.scrollBehavior = previousScrollBehavior
  }
  requestAnimationFrame(animate)
}
export default function Landing() {
  const [templates, setTemplates] = useState<InvitationTemplate[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [catalogLoading, setCatalogLoading] = useState(true)
  const [catalogError, setCatalogError] = useState('')
  const [category, setCategory] = useState('All Templates')
  const categoryBar = useRef<HTMLDivElement>(null)
  const [visibleCategory, setVisibleCategory] = useState(category)
  const switchingCategory = visibleCategory !== category
  useLayoutEffect(() => {
    if (!switchingCategory) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCategory(category)
      return
    }
    // Keep the old results mounted until their exit transition has finished.
    const timer = window.setTimeout(() => setVisibleCategory(category), 150)
    return () => window.clearTimeout(timer)
  }, [category, switchingCategory])
  useLayoutEffect(() => {
    const bar = categoryBar.current
    const active = bar?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
    if (!bar || !active) return
    const alignHighlight = () => {
      bar.style.setProperty('--tab-left', active.offsetLeft + 'px')
      bar.style.setProperty('--tab-width', active.offsetWidth + 'px')
    }
    alignHighlight()
    const observer = new ResizeObserver(alignHighlight)
    bar.querySelectorAll('button').forEach(button => observer.observe(button))
    return () => observer.disconnect()
  }, [category, templates])
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [slide, setSlide] = useState(0)
  const [sectionSeed] = useState(() => Math.floor(Math.random() * 2 ** 32))
  const [trackingScroll, setTrackingScroll] = useState(false)
  const centeredSlide = Math.round(slide) % (templates.length || 1)
  const carouselRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const carousel = carouselRef.current
    const count = templates.length
    if (!carousel || count < 2) return
    let settleTimer: number
    function scrollCarousel(event: WheelEvent) {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      if (event.cancelable) event.preventDefault()
      const width = (event.currentTarget as HTMLElement).clientWidth
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? width : 1
      const movement = event.deltaX * unit / Math.max(80, width * .157)
      setTrackingScroll(true)
      setSlide(current => ((current + movement) % count + count) % count)
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => {
        setTrackingScroll(false)
        setSlide(current => Math.round(current) % count)
      }, 140)
    }
    carousel.addEventListener('wheel', scrollCarousel, { passive: false })
    return () => {
      window.clearTimeout(settleTimer)
      carousel.removeEventListener('wheel', scrollCarousel)
    }
  }, [templates.length])
  const [sort, setSort] = useState('featured')
  const [favorites, setFavorites] = useState<(number | string)[]>([])
  const [previewLoaded, setPreviewLoaded] = useState(false)
  const categories = ['All Templates', ...new Set(templates.map(template => template.category).filter(Boolean))]
  const currentTemplate = templates.find(template => template.id === selected) ?? templates[0]
  const previewData = currentTemplate ? invitationExample(currentTemplate.id) : undefined
  const path = previewData ? '/client/live-preview' : currentTemplate?.preview_url ?? '/client/live-preview'
  const filtered = templates.filter(t => (visibleCategory === 'All Templates' || t.category === visibleCategory) && `${t.name} ${t.category}`.toLowerCase().includes(query.toLowerCase()) && (sort !== 'favorites' || favorites.includes(t.id)))
  const visibleIds = new Set(filtered.map(template => template.id))
  const orderedTemplates = sort === 'name' ? [...templates].sort((a, b) => a.name.localeCompare(b.name)) : templates
  useEffect(() => {
    // Homepage-only SEO head: title and canonical. Restored/removed on unmount so invitation pages are unaffected.
    const previousTitle = document.title
    document.title = 'Wedding Website Invitations | Shaadi Invites'
    const canonical = document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = 'https://www.shaadiinvites.in/'
    document.head.appendChild(canonical)
    return () => {
      document.title = previousTitle
      canonical.remove()
    }
  }, [])
  useEffect(() => {
    let cancelled = false
    loadTemplateCatalog(true).then(items => {
      if (cancelled) return
      setTemplates(items)
      setSelected(current => current !== null && items.some(template => template.id === current) ? current : items[0]?.id ?? null)
    }).catch(error => {
      if (!cancelled) setCatalogError(error instanceof Error ? error.message : 'Could not load templates.')
    }).finally(() => { if (!cancelled) setCatalogLoading(false) })
    return () => { cancelled = true }
  }, [])
  useLayoutEffect(() => {
    if (!previewData) return
    try { sessionStorage.setItem('shaadi-client-live-preview', JSON.stringify(previewData)) } catch { /* Preview can still open with the template defaults. */ }
  }, [previewData])
  function chooseTemplate(id: number) {
    if (id !== selected) { setSelected(id); setPreviewLoaded(false) }
    document.getElementById('live-preview')?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  return <div className="showcase-page">
    <main className="showcase-content">
        <section className="studio-hero">
          <img className="hero-art" src="/landing/palace-wedding-hero.jpg" alt="" fetchPriority="high"/>
          <div className="hero-copy">
            <h1>Online wedding invitations</h1>
            <p className="hero-description">Bring your celebrations together in one invitation you can share with everyone you love.</p>
            <a className="gold-button" href="#full-catalog" onClick={event => { event.preventDefault(); scrollToTemplates() }}>Browse templates <ButtonArrow/></a>
          </div>
          <aside id="live-preview" className="showcase-preview" aria-label="Live invitation preview">
            <div className="phone-stage"><div className="iphone-frame"><div className="iphone-screen">
              {!previewLoaded && currentTemplate && <img className="phone-placeholder" style={{ zIndex: 2, pointerEvents: 'none' }} src={currentTemplate.thumbnail_url} alt="Loading invitation preview"/>}
              {currentTemplate && <InvitationPreviewFrame templateId={currentTemplate.id} key={selected} src={path} title={`${currentTemplate.name}: interactive wedding invitation`} allow="autoplay; fullscreen" style={{ opacity: previewLoaded ? 1 : 0 }} onLoad={() => setPreviewLoaded(true)} allowFullScreen/>}
              <div className="dynamic-island" aria-hidden="true"><span/></div>
            </div></div></div>
          </aside>
        </section>
        <section className="popular-templates" id="templates" aria-labelledby="popular-title">
          <h2 id="popular-title">Most Popular <em>Invitation Templates</em></h2>
          <p>Discover beautifully designed wedding invitation templates</p>
          {templates.length > 0 && <>
            <div className="invitation-carousel" ref={carouselRef} data-tracking={trackingScroll}>
              {templates.map((template, index) => {
                const count = templates.length
                const ahead = (index - slide + count) % count
                const offset = ahead > count / 2 ? ahead - count : ahead
                const depth = Math.abs(offset)
                if (depth > 7) return null
                const x = Math.sign(offset) * 44 * (1 - Math.exp(-depth / 2.8))
                return <button key={template.id} className="carousel-cover"
                  style={{ left: `${50 + x}%`, zIndex: 8 - Math.round(depth), opacity: 1 / (1 + depth * .32),
                    transform: `translate(-50%, -50%) perspective(800px) rotateY(${Math.sign(offset) * -Math.min(depth * 29, 68)}deg) scale(${1 / (1 + depth * .28)})` }}
                  tabIndex={centeredSlide === index ? 0 : -1}
                  aria-label={`${centeredSlide === index ? 'Preview' : 'Show'} ${template.name}`}
                  onClick={() => centeredSlide === index ? chooseTemplate(template.id) : setSlide(index)}>
                  {centeredSlide === index && TEMPLATE_INTRO_VIDEOS[template.id]
                    ? <video src={TEMPLATE_INTRO_VIDEOS[template.id]} poster={template.thumbnail_url} muted loop playsInline autoPlay />
                    : <img src={TEMPLATE_INTRO_IMAGES[template.id] ?? template.thumbnail_url} alt="" />}
                  <span>{template.name}</span>
                </button>
              })}
              {templates.length > 1 && ([-1, 1] as const).map(step => <button key={step} className={`carousel-arrow ${step < 0 ? 'previous' : 'next'}`}
                aria-label={step < 0 ? 'Previous template' : 'Next template'}
                onClick={() => setSlide(current => (Math.round(current) + step + templates.length) % templates.length)}>
                <LineIcon name={step < 0 ? 'previous' : 'next'}/>
              </button>)}
            </div>
            <div className="carousel-dots">{templates.map((template, index) => <button key={template.id}
              aria-current={centeredSlide === index} aria-label={`Show ${template.name}`} onClick={() => setSlide(index)} />)}</div>
          </>}
        </section>
        <section className="template-section" id="full-catalog" aria-labelledby="template-title">
          <div className="catalog-title"><h2 id="template-title">The invitation collection</h2></div>
          <div className="catalog-tools">
            <div ref={categoryBar} className="catalog-categories" role="group" aria-label="Template categories">
              {categories.map(label => <button key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>{label === 'All Templates' ? 'All designs' : label}</button>)}
            </div>
            <div className="catalog-order">
              <button className="search-toggle" aria-label="Search templates" aria-expanded={searchOpen} onClick={() => { if (searchOpen) setQuery(''); setSearchOpen(!searchOpen) }}><SearchIcon/></button>
              <span>{filtered.length} {filtered.length === 1 ? 'design' : 'designs'}</span>
              <select aria-label="Sort templates" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="featured">Featured</option><option value="name">Name: A–Z</option><option value="favorites">Your Favourites</option>
              </select>
            </div>
          </div>
          {searchOpen && <label className="template-search"><SearchIcon/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Find your invitation…" aria-label="Search templates"/><button onClick={() => { setQuery(''); setSearchOpen(false) }} aria-label="Close search">×</button></label>}
          <div className="catalog-results" data-switching={switchingCategory} aria-busy={switchingCategory}>
          <div className="template-list">{!catalogLoading && !catalogError && orderedTemplates.map(template => {
            const design = designs.find(item => item.id === template.id)
            const screenSrc = invitationExample(template.id)
              ? `/client/live-preview?catalog=1&template=${template.id}`
              : design?.route || template.preview_url
            return <article className="template-card" key={template.id} hidden={!visibleIds.has(template.id)}>
              <div className="catalog-stage">
                <button className="catalog-pair" aria-label={`Preview ${template.name}`} aria-pressed={selected === template.id} onClick={() => chooseTemplate(template.id)}>
                  <span className="catalog-sheet">
                    <CatalogScreen src={screenSrc} poster={template.thumbnail_url} title={template.name + ' interior'} seed={(sectionSeed ^ template.id) >>> 0}/>
                  </span>
                  <span className="catalog-handset">
                    <img src={template.thumbnail_url} alt="" loading="lazy"/>
                  </span>
                </button>
                {template.category && <span className="catalog-label">{template.category}</span>}
                <button className="catalog-heart" aria-label={`Favourite ${template.name}`} aria-pressed={favorites.includes(template.id)} onClick={() => setFavorites(prev => prev.includes(template.id) ? prev.filter(id => id !== template.id) : [...prev, template.id])}><LineIcon name="heart"/></button>
              </div>
              <button className="catalog-name" onClick={() => chooseTemplate(template.id)}>{template.name}</button>
              {design && <p className="catalog-description">{design.description}</p>}
            </article>
          })}</div>
          {catalogLoading && <div className="template-empty"><h3>Loading templates…</h3></div>}
          {catalogError && <div className="template-empty"><h3>Templates could not be loaded.</h3><p>{catalogError}</p></div>}
          {!catalogLoading && !catalogError && filtered.length === 0 && <div className="template-empty"><h3>A beautiful beginning is on its way.</h3><p>No templates match this selection yet.</p><button onClick={() => { setCategory('All Templates'); setQuery(''); setSort('featured') }}>Explore all templates <ButtonArrow/></button></div>}
          </div>
        </section>
    </main>
    <footer className="showcase-footer">SHAADI INVITES <span>·</span> A celebration begins with an invitation</footer>
  </div>
}

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import InvitationPreviewFrame from '../invitations/InvitationPreviewFrame'
import { invitationExample } from '../invitations/templateData'
import { designs } from '../invitations/model'
import CatalogScreen from '../invitations/CatalogScreen'
import { loadTemplateCatalog } from '../invitations/templateCatalog'
import type { InvitationTemplate } from '../invitations/templateCatalog'
import './Landing.css'
import './EmbedTemplates.css'

const HEX_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/

function parseColor(value: string | null): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (trimmed.toLowerCase() === 'transparent') return 'transparent'
  return HEX_COLOR.test(trimmed) ? trimmed : null
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 6 6" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z" />
    </svg>
  )
}

function ButtonArrow() {
  return (
    <svg className="button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  )
}

export default function EmbedTemplates() {
  const [searchParams] = useSearchParams()
  const rootRef = useRef<HTMLDivElement>(null)
  const categoryBar = useRef<HTMLDivElement>(null)

  const bgColor = useMemo(() => parseColor(searchParams.get('bg')) ?? 'transparent', [searchParams])
  const textColor = useMemo(() => parseColor(searchParams.get('text')), [searchParams])
  const showTitle = searchParams.get('title') !== '0' && searchParams.get('title') !== 'false'

  const [templates, setTemplates] = useState<InvitationTemplate[]>([])
  const [catalogLoading, setCatalogLoading] = useState(true)
  const [catalogError, setCatalogError] = useState('')
  const [category, setCategory] = useState('All Templates')
  const [visibleCategory, setVisibleCategory] = useState(category)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [sort, setSort] = useState('featured')
  const [favorites, setFavorites] = useState<(number | string)[]>([])
  const [sectionSeed] = useState(() => Math.floor(Math.random() * 2 ** 32))
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [previewLoaded, setPreviewLoaded] = useState(false)

  const switchingCategory = visibleCategory !== category

  useLayoutEffect(() => {
    const html = document.documentElement
    const body = document.body
    html.classList.add('embed-templates-doc')
    body.classList.add('embed-templates-doc')
    html.style.setProperty('--embed-bg', bgColor)
    if (textColor) html.style.setProperty('--embed-text', textColor)
    else html.style.removeProperty('--embed-text')

    return () => {
      html.classList.remove('embed-templates-doc')
      body.classList.remove('embed-templates-doc')
      html.style.removeProperty('--embed-bg')
      html.style.removeProperty('--embed-text')
    }
  }, [bgColor, textColor])

  useLayoutEffect(() => {
    if (!switchingCategory) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleCategory(category)
      return
    }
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

  useEffect(() => {
    let cancelled = false
    loadTemplateCatalog(true)
      .then(items => {
        if (!cancelled) setTemplates(items)
      })
      .catch(error => {
        if (!cancelled) setCatalogError(error instanceof Error ? error.message : 'Could not load templates.')
      })
      .finally(() => {
        if (!cancelled) setCatalogLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (window.self === window.top) return
    const node = rootRef.current
    if (!node) return

    let lastHeight = 0
    const postHeight = () => {
      const height = Math.ceil(node.getBoundingClientRect().height)
      if (height > 0 && height !== lastHeight) {
        lastHeight = height
        window.parent.postMessage({ type: 'shaadi-templates-resize', height }, '*')
      }
    }

    postHeight()
    const observer = new ResizeObserver(postHeight)
    observer.observe(node)
    window.addEventListener('load', postHeight)
    return () => {
      observer.disconnect()
      window.removeEventListener('load', postHeight)
    }
  }, [templates.length, visibleCategory, searchOpen, catalogLoading])

  const categories = ['All Templates', ...new Set(templates.map(template => template.category).filter(Boolean))]
  const filtered = templates.filter(
    t =>
      (visibleCategory === 'All Templates' || t.category === visibleCategory) &&
      `${t.name} ${t.category}`.toLowerCase().includes(query.toLowerCase()) &&
      (sort !== 'favorites' || favorites.includes(t.id)),
  )
  const visibleIds = new Set(filtered.map(template => template.id))
  const orderedTemplates = sort === 'name' ? [...templates].sort((a, b) => a.name.localeCompare(b.name)) : templates
  const activeTemplate = selectedId !== null ? templates.find(t => t.id === selectedId) ?? null : null
  const previewData = activeTemplate ? invitationExample(activeTemplate.id) : undefined
  const previewPath = previewData ? '/client/live-preview' : activeTemplate?.preview_url ?? '/client/live-preview'

  useLayoutEffect(() => {
    if (!previewData) return
    try {
      sessionStorage.setItem('shaadi-client-live-preview', JSON.stringify(previewData))
    } catch {
      /* Preview can still open with template defaults. */
    }
  }, [previewData])

  useEffect(() => {
    if (selectedId === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedId])

  function openTemplate(template: InvitationTemplate) {
    setPreviewLoaded(false)
    setSelectedId(template.id)
  }

  return (
    <div ref={rootRef} className="showcase-page embed-templates-page">
      <main className="showcase-content">
        <section className="template-section" id="full-catalog" aria-labelledby={showTitle ? 'template-title' : undefined}>
          {showTitle && (
            <div className="catalog-title">
              <h2 id="template-title">The invitation collection</h2>
            </div>
          )}
          <div className="catalog-tools">
            <div ref={categoryBar} className="catalog-categories" role="group" aria-label="Template categories">
              {categories.map(label => (
                <button key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>
                  {label === 'All Templates' ? 'All designs' : label}
                </button>
              ))}
            </div>
            <div className="catalog-order">
              <button
                className="search-toggle"
                aria-label="Search templates"
                aria-expanded={searchOpen}
                onClick={() => {
                  if (searchOpen) setQuery('')
                  setSearchOpen(!searchOpen)
                }}
              >
                <SearchIcon />
              </button>
              <span>
                {filtered.length} {filtered.length === 1 ? 'design' : 'designs'}
              </span>
              <select aria-label="Sort templates" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="name">Name: A–Z</option>
                <option value="favorites">Your Favourites</option>
              </select>
            </div>
          </div>
          {searchOpen && (
            <label className="template-search">
              <SearchIcon />
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Find your invitation…"
                aria-label="Search templates"
              />
              <button
                onClick={() => {
                  setQuery('')
                  setSearchOpen(false)
                }}
                aria-label="Close search"
              >
                ×
              </button>
            </label>
          )}
          <div className="catalog-results" data-switching={switchingCategory} aria-busy={switchingCategory}>
            <div className="template-list">
              {!catalogLoading &&
                !catalogError &&
                orderedTemplates.map(template => {
                  const design = designs.find(item => item.id === template.id)
                  const screenSrc = invitationExample(template.id)
                    ? `/client/live-preview?catalog=1&template=${template.id}`
                    : design?.route || template.preview_url
                  return (
                    <article className="template-card" key={template.id} hidden={!visibleIds.has(template.id)}>
                      <div className="catalog-stage">
                        <button
                          className="catalog-pair"
                          aria-label={`Preview ${template.name}`}
                          onClick={() => openTemplate(template)}
                        >
                          <span className="catalog-sheet">
                            <CatalogScreen
                              src={screenSrc}
                              poster={template.thumbnail_url}
                              title={template.name + ' interior'}
                              seed={(sectionSeed ^ template.id) >>> 0}
                            />
                          </span>
                          <span className="catalog-handset">
                            <img src={template.thumbnail_url} alt="" loading="lazy" />
                          </span>
                        </button>
                        {template.category && <span className="catalog-label">{template.category}</span>}
                        <button
                          className="catalog-heart"
                          aria-label={`Favourite ${template.name}`}
                          aria-pressed={favorites.includes(template.id)}
                          onClick={() =>
                            setFavorites(prev =>
                              prev.includes(template.id) ? prev.filter(id => id !== template.id) : [...prev, template.id],
                            )
                          }
                        >
                          <HeartIcon />
                        </button>
                      </div>
                      <button className="catalog-name" onClick={() => openTemplate(template)}>
                        {template.name}
                      </button>
                      {design && <p className="catalog-description">{design.description}</p>}
                    </article>
                  )
                })}
            </div>
            {catalogLoading && (
              <div className="template-empty">
                <h3>Loading templates…</h3>
              </div>
            )}
            {catalogError && (
              <div className="template-empty">
                <h3>Templates could not be loaded.</h3>
                <p>{catalogError}</p>
              </div>
            )}
            {!catalogLoading && !catalogError && filtered.length === 0 && (
              <div className="template-empty">
                <h3>A beautiful beginning is on its way.</h3>
                <p>No templates match this selection yet.</p>
                <button
                  onClick={() => {
                    setCategory('All Templates')
                    setQuery('')
                    setSort('featured')
                  }}
                >
                  Explore all templates <ButtonArrow />
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      {activeTemplate && (
        <div
          className="embed-preview-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeTemplate.name} mobile preview`}
          onClick={() => setSelectedId(null)}
        >
          <div className="embed-preview-shell" onClick={event => event.stopPropagation()}>
            <div className="embed-preview-bar">
              <span className="embed-preview-name">{activeTemplate.name}</span>
              <button
                type="button"
                className="embed-preview-close"
                aria-label="Close preview"
                onClick={() => setSelectedId(null)}
              >
                ×
              </button>
            </div>
            <div className="phone-stage">
              <div className="iphone-frame">
                <div className="iphone-screen">
                  {!previewLoaded && (
                    <img
                      className="phone-placeholder"
                      style={{ zIndex: 2, pointerEvents: 'none' }}
                      src={activeTemplate.thumbnail_url}
                      alt="Loading invitation preview"
                    />
                  )}
                  <InvitationPreviewFrame
                    templateId={activeTemplate.id}
                    key={activeTemplate.id}
                    src={previewPath}
                    title={`${activeTemplate.name}: interactive wedding invitation`}
                    allow="autoplay; fullscreen"
                    style={{ opacity: previewLoaded ? 1 : 0 }}
                    onLoad={() => setPreviewLoaded(true)}
                    allowFullScreen
                  />
                  <div className="dynamic-island" aria-hidden="true">
                    <span />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

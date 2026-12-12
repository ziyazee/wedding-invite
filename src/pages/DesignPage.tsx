import { useEffect, useLayoutEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import InvitationPreviewFrame from '../invitations/InvitationPreviewFrame'
import { invitationExample } from '../invitations/templateData'
import { designs } from '../invitations/model'
import type { InvitationData } from '../invitations/model'
import { loadTemplateCatalog } from '../invitations/templateCatalog'
import type { InvitationTemplate } from '../invitations/templateCatalog'
import { FONT_URL, Icon, Logo, OFFER, designSlug, listPrice, whatsapp } from './landingShared'
import './NewLanding.css'
import './DesignPage.css'

const PREVIEW_KEY = 'shaadi-client-live-preview'
const SHOW_PRICES = false

const STEPS = [
  { title: 'Message us', when: 'Today' },
  { title: 'Your preview', when: 'Same day' },
  { title: 'You pay', when: 'Only if you love it' },
]

const FEATURES = [
  { title: 'Your names and families', text: 'On every screen, from the opening film to the last page.' },
  { title: 'Every function', text: 'Haldi to reception, each with its own date, time, venue and map.' },
  { title: 'Your song', text: 'The music you choose plays as your guests open the invitation.' },
  { title: 'Changed plans? Same link', text: 'If a time or venue changes, we update it and everyone sees it on the same link.' },
  { title: 'Made for you by our team', text: 'Send your details in any format, even voice notes. We place every line for you.' },
  { title: 'One link', text: 'Share it on WhatsApp. It opens in any phone browser, no app needed.' },
]

const shiftDate = (iso: string, days: number) => {
  const date = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return iso
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

function personalise(base: InvitationData, groom: string, bride: string, date: string): InvitationData {
  const days = date && base.date ? Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${base.date}T00:00:00Z`)) / 86400000) : 0
  return {
    ...base,
    groom: groom.trim() || base.groom,
    bride: bride.trim() || base.bride,
    date: date || base.date,
    events: days ? base.events.map(event => ({ ...event, date: event.date ? shiftDate(event.date, days) : event.date })) : base.events,
  }
}

export default function DesignPage() {
  const { slug = '' } = useParams()
  const location = useLocation()
  const passed = (location.state as { template?: InvitationTemplate } | null)?.template
  const [template, setTemplate] = useState<InvitationTemplate | null>(passed && designSlug(passed) === slug ? passed : null)
  const [missing, setMissing] = useState(false)
  const [frameKey, setFrameKey] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [full, setFull] = useState(false)
  const [groom, setGroom] = useState('')
  const [bride, setBride] = useState('')
  const [date, setDate] = useState('')

  useLayoutEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONT_URL
    document.head.append(link)
    window.scrollTo(0, 0)
    return () => link.remove()
  }, [])

  useEffect(() => {
    if (template && designSlug(template) === slug) return
    let cancelled = false
    loadTemplateCatalog(true)
      .then(items => {
        if (cancelled) return
        const found = items.find(item => designSlug(item) === slug)
        if (found) setTemplate(found)
        else setMissing(true)
      })
      .catch(() => { if (!cancelled) setMissing(true) })
    return () => { cancelled = true }
  }, [slug, template])

  useEffect(() => {
    if (!template) return
    const previous = document.title
    document.title = `${template.name} · Wedding invitation | Shaadi Invites`
    return () => { document.title = previous }
  }, [template])

  const example = template ? invitationExample(template.id) : undefined
  const src = example ? `/client/live-preview?template=${template!.id}` : template?.preview_url ?? ''

  useLayoutEffect(() => {
    if (!example) return
    try { sessionStorage.setItem(PREVIEW_KEY, JSON.stringify(example)) } catch { /* The preview falls back to the template's sample couple. */ }
  }, [example])

  useEffect(() => {
    if (!full) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setFull(false) }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKey) }
  }, [full])

  function showNames(event: FormEvent) {
    event.preventDefault()
    if (!example) return
    try { sessionStorage.setItem(PREVIEW_KEY, JSON.stringify(personalise(example, groom, bride, date))) } catch { /* Keep the sample couple. */ }
    setLoaded(false)
    setFrameKey(key => key + 1)
    if (window.matchMedia('(max-width: 900px)').matches) setFull(true)
  }

  if (missing) return <div className="nl-page dp-page">
    <DesignNav />
    <main className="dp-missing">
      <h1>We could not find this design.</h1>
      <p>It may have been renamed. Browse the full collection or message us and we will send it to you.</p>
      <Link className="nl-btn" to="/#collection">See all designs</Link>
    </main>
  </div>

  if (!template) return <div className="nl-page dp-page"><DesignNav /><p className="dp-loading">Loading design…</p></div>

  const description = designs.find(item => item.id === template.id)?.description
  const order = whatsapp(`Hi! I would like the ${template.name} design for our wedding invitation.`)
  const title = `${template.name}: interactive wedding invitation`

  return <div className="nl-page dp-page">
    <DesignNav />
    <main className="dp-main">
      <div className="dp-head">
        <div>
          <p className="dp-head-name">{template.name}</p>
          <p>{SHOW_PRICES && <><s>₹{listPrice(template.id)}</s> ₹{OFFER.now} · </>}Ready the same day</p>
        </div>
        <a className="nl-btn nl-btn-small dp-order" href={order} target="_blank" rel="noreferrer"><Icon name="whatsapp" />Get it</a>
      </div>

      <section className="dp-stage" aria-label="Live preview">
        {example && <form className="dp-names" onSubmit={showNames}>
          <h2>See it with your names</h2>
          <p>Type yours in, then open the invitation.</p>
          <div className="dp-fields">
            <label><span>Groom’s name</span><input value={groom} onChange={event => setGroom(event.target.value)} placeholder="Rahul" maxLength={24} autoComplete="off" /></label>
            <label><span>Bride’s name</span><input value={bride} onChange={event => setBride(event.target.value)} placeholder="Priya" maxLength={24} autoComplete="off" /></label>
            <label><span>Wedding date</span><input type="date" value={date} onChange={event => setDate(event.target.value)} /></label>
            <button type="submit" className="nl-btn dp-show">Show me</button>
          </div>
        </form>}

        <div className="dp-phone">
          <div className="dp-screen">
            {!loaded && <img className="dp-poster" src={template.thumbnail_url} alt="" />}
            {!full && <InvitationPreviewFrame key={frameKey} templateId={template.id} src={src} title={title}
              allow="autoplay; fullscreen" allowFullScreen style={{ opacity: loaded ? 1 : 0 }} onLoad={() => setLoaded(true)} />}
          </div>
        </div>

        <div className="dp-demo">
          <button type="button" className="nl-btn nl-btn-ghost" onClick={() => { setLoaded(false); setFull(true) }}><Icon name="eye" />View full screen</button>
          <p>Try it yourself: open it, scroll, tap through like a guest.</p>
        </div>
      </section>

      <section className="dp-info">
        <p className="dp-eyebrow">Digital wedding invitation{template.category ? ` · ${template.category}` : ''}</p>
        <h1>{template.name}</h1>
        {description && <p className="dp-lede">{description}</p>}

        {SHOW_PRICES && <p className="dp-price"><s>₹{listPrice(template.id)}</s><b>₹{OFFER.now}</b><span>Launch offer</span></p>}
        <p className="dp-price-note">{SHOW_PRICES && 'One payment. '}A complete website invitation with your own link, your song and every function. Ready the same day.</p>
        <a className="nl-btn dp-cta" href={order} target="_blank" rel="noreferrer"><Icon name="whatsapp" />Get this design</a>

        <div className="dp-assure">
          <Icon name="shield" />
          <div>
            <b>Free preview before you pay</b>
            <p>We build your invitation first and send you the live link. Love it? {SHOW_PRICES ? `Pay ₹${OFFER.now}.` : 'Pay and share it.'} Not sure? There is nothing to pay.</p>
          </div>
        </div>

        <div className="dp-steps">
          <span className="dp-steps-bar" aria-hidden="true" />
          <ol>
            {STEPS.map(step => <li key={step.title}><b>{step.title}</b><span>{step.when}</span></li>)}
          </ol>
          <p>Counted from when we have your details. Most invitations are ready the same day.</p>
        </div>

        <dl className="dp-features">
          {FEATURES.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}
        </dl>
      </section>
    </main>

    <footer className="dp-footer">
      <span>© {new Date().getFullYear()} Shaadi Invites</span>
      <a href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp +91 79759 48093</a>
    </footer>

    {full && <div className="nl-modal nl-modal-full dp-full" role="dialog" aria-modal="true" aria-label={`${template.name} live preview`}>
      {!loaded && <img className="nl-modal-poster" src={template.thumbnail_url} alt="" />}
      <iframe key={frameKey} src={src} title={title} allow="autoplay; fullscreen" allowFullScreen style={{ opacity: loaded ? 1 : 0 }} onLoad={() => setLoaded(true)} />
      <button type="button" className="nl-modal-close" aria-label="Close preview" onClick={() => { setLoaded(false); setFull(false) }}><Icon name="close" /></button>
      <div className="nl-modal-full-bar">
        <a className="nl-btn" href={order} target="_blank" rel="noreferrer"><Icon name="whatsapp" />Get this design</a>
      </div>
    </div>}
  </div>
}

function DesignNav() {
  return <header className="dp-nav">
    <Link className="dp-back" to="/#collection"><Icon name="back" />All designs</Link>
    <Link className="nl-brand" to="/" aria-label="Shaadi Invites home"><Logo /></Link>
    <a className="nl-btn nl-btn-small dp-nav-cta" href={whatsapp()} target="_blank" rel="noreferrer">Start your card</a>
  </header>
}

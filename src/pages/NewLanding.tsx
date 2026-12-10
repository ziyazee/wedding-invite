import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, SyntheticEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import InvitationPreviewFrame from '../invitations/InvitationPreviewFrame'
import { invitationExample } from '../invitations/templateData'
import { designs } from '../invitations/model'
import { loadTemplateCatalog } from '../invitations/templateCatalog'
import type { InvitationTemplate } from '../invitations/templateCatalog'
import { TEMPLATE_INTRO_VIDEOS, TEMPLATE_INTRO_IMAGES } from '../lib/templateCardData'
import { HeartField } from './NewLandingHearts'
import './NewLanding.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

const ART = '/landing/new-landing/'
const FONT_URL = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap'
const WHATSAPP_NUMBER = '917975948093'
const SHOW_PRICING = false
const SHOW_CARD_PRICES = true
const SHOW_HERO_OFFER = true
const OFFER = { was: '3,999', now: '699', off: 82 }
// Placeholder list prices until real per-design pricing is set.
const LIST_PRICES = ['3,499', '3,699', '3,999']
const listPrice = (id: number) => LIST_PRICES[id % LIST_PRICES.length]
const whatsapp = (message = 'Hi! I would like a wedding invitation.') => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

function LogoMark() {
  return <svg className="nl-logo-mark" viewBox="0 0 64 64" aria-hidden="true">
    <defs>
      <linearGradient id="nl-logo-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffe3ea" />
        <stop offset=".45" stopColor="#e9a9b9" />
        <stop offset="1" stopColor="#b9667f" />
      </linearGradient>
      <radialGradient id="nl-logo-seal" cx=".38" cy=".3" r=".8">
        <stop offset="0" stopColor="#ffd4de" />
        <stop offset=".5" stopColor="#e07c98" />
        <stop offset="1" stopColor="#9c2f52" />
      </radialGradient>
    </defs>
    <rect x="7" y="15" width="50" height="36" rx="7" fill="none" stroke="url(#nl-logo-gold)" strokeWidth="2.4" />
    <path d="M9 19.5 27.4 34.8M54.9 19.5 36.6 34.8M9.5 48.6 24 37.4M54.5 48.6 40 37.4" fill="none" stroke="url(#nl-logo-gold)" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M32 47.5C23.6 42.2 21.2 37.3 23.6 33.4c2.2-3.5 6.4-3.4 8.4-.3 2-3.1 6.2-3.2 8.4.3 2.4 3.9 0 8.8-8.4 14.1Z" fill="url(#nl-logo-seal)" stroke="#ffe3ea" strokeWidth="1.1" strokeLinejoin="round" />
    <path d="M26.6 35.2c.6-1.4 2-2 3.2-1.6" fill="none" stroke="#fff3f6" strokeWidth="1.2" strokeLinecap="round" opacity=".85" />
  </svg>
}

function FreeClaim({ className = 'nl-promo-free' }: { className?: string }) {
  return <span className={className}><Icon name="check" /><span><b>Get your invitation free to preview</b>Pay only if you want to keep it</span></span>
}

function Offer() {
  return <a className="nl-promo" href={whatsapp(`Hi! I would like a wedding invitation at the launch offer of ₹${OFFER.now}.`)} target="_blank" rel="noreferrer">
    <span className="nl-promo-frame" />
    <span className="nl-promo-body">
      <span className="nl-promo-head"><span className="nl-offer-tag">Launch offer</span><span className="nl-promo-limited">Limited period</span></span>
      <span className="nl-promo-claim"><b><small>Get your invitation</small><span><em>Free</em> to preview</span></b><span><Icon name="check" />Pay only if you want to keep it</span></span>
      <span className="nl-promo-amount"><s>₹{OFFER.was}</s><b>₹{OFFER.now}</b><span className="nl-promo-note">Complete website invitation<br />same day delivery</span></span>
    </span>
    <OfferSeal />
  </a>
}

function OfferSeal({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const gold = `url(#${id}-gold)`
  return <span className={`nl-promo-stamp ${className}`}>
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" /><stop offset=".28" stopColor="#e6bd64" /><stop offset=".52" stopColor="#a8761f" />
          <stop offset=".76" stopColor="#f7dd90" /><stop offset="1" stopColor="#b5832c" />
        </linearGradient>
        <path id={`${id}-ring`} d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill={gold} />
      <circle cx="60" cy="60" r="55.5" fill="#3b0c22" />
      <circle cx="60" cy="60" r="53.5" fill="none" stroke={gold} strokeWidth=".6" />
      <circle cx="60" cy="60" r="36.5" fill="none" stroke={gold} strokeWidth="1" />
      <g className="nl-promo-orbit">
        <text fill={gold} fontSize="8" fontWeight="600" dominantBaseline="central">
          <textPath href={`#${id}-ring`} textLength="280" lengthAdjust="spacing">LAUNCH OFFER ✦ LIMITED PERIOD ✦ </textPath>
        </text>
      </g>
    </svg>
    <span><b>{OFFER.off}%</b>off</span>
  </span>
}

function Logo() {
  return <img className="nl-logo-img" src="/landing/new-landing/logo-wordmark.png" alt="" width="670" height="90" />
}

// Most popular carousel: the nine designs with an opening video; Mandap at Dusk always first
const POPULAR_IDS = [4, 2, 1, 5, 7, 6, 17, 19, 20]
const POPULAR_FILMS: Record<number, string> = {
  ...TEMPLATE_INTRO_VIDEOS,
  17: '/templates/tajmahal/assets/opening.mp4',
  19: '/templates/pearl/opening-v2.mp4',
  20: '/templates/kerala-dawn/kerala.mp4',
}

const MAJESTIC_SITE = `${ART}majestic-site.jpg`
const HERO_FILM = { video: '/templates/majestic/assets/hero-bg-l-slFnvE.mp4', poster: '/templates/majestic/assets/hero-poster-DkA1j00-.jpg' }

const RIBBON = ['Every function on one link', 'Opens on any phone', 'No app for guests', 'Your own song', 'Live countdown', 'Venue maps', 'RSVP in one tap', 'Edit after sending', 'Made by our team']

const STORY = [
  { title: 'Choose the design you love', text: 'Pick your favourite from the collection and send us your request on WhatsApp.' },
  { title: 'Share your details', text: 'Your names, dates and venues, or simply a soft copy of your printed invitation card.' },
  { title: 'Get your website invitation', text: 'Same day delivery, ready to share with every family.' },
]

const FUNCTIONS = [
  { name: 'Haldi', when: 'Fri, 10:00 am', tone: '#e2b867' },
  { name: 'Mehndi', when: 'Fri, 6:00 pm', tone: '#9fae86' },
  { name: 'Sangeet', when: 'Sat, 8:00 pm', tone: '#d9a0ab' },
  { name: 'Wedding', when: 'Sun, 11:00 am', tone: '#b76e79' },
  { name: 'Reception', when: 'Mon, 7:30 pm', tone: '#8e6a8a' },
]

const GUESTS = [
  { name: 'Groom’s family', note: 'All functions', initials: ['R', 'S', 'K'] },
  { name: 'Bride’s family', note: 'All functions', initials: ['M', 'P', 'A'] },
  { name: 'College friends', note: 'Sangeet and wedding', initials: ['T', 'N', 'V'] },
  { name: 'Office', note: 'Reception only', initials: ['D', 'J', 'L'] },
]


// Mobile flow map, in a 400 × 690 space that fills most of a phone screen: four function tags scattered
// above the invitation card (y 210–405), three guest cards scattered below, joined by curved lines.
const FLOW_M_FNS = [
  { ...FUNCTIONS[1], at: [128, 40], into: 168 },
  { ...FUNCTIONS[2], at: [288, 64], into: 232 },
  { ...FUNCTIONS[3], at: [62, 132], into: 104 },
  { ...FUNCTIONS[4], at: [338, 150], into: 296 },
]
const FLOW_M_GUESTS = [
  { name: 'Family', note: 'All functions', initials: ['R', 'S', 'K'], at: [82, 490], from: 130 },
  { name: 'Friends', note: 'Sangeet and wedding', initials: ['T', 'N', 'V'], at: [200, 628], from: 200 },
  { name: 'Office', note: 'Reception only', initials: ['D', 'J', 'L'], at: [318, 520], from: 270 },
]
const FLOW_M_HUB = { top: 210, bottom: 405 }
const flowAt = ([x, y]: number[]) => ({ left: `${x / 4}%`, top: `${y / 6.9}%` })

function MobileFlow() {
  return <div className="nl-flow-m" data-inview>
    <svg className="nl-flow-m-lines" viewBox="0 0 400 690" preserveAspectRatio="none" aria-hidden="true">
      {FLOW_M_FNS.map((item, index) => {
        const [x, y] = item.at
        const from = y + 22, to = FLOW_M_HUB.top, mid = (from + to) / 2
        const d = `M${x} ${from} C ${x} ${mid + 10}, ${item.into} ${mid - 10}, ${item.into} ${to}`
        return <g key={item.name}>
          <path d={d} pathLength={1} style={{ '--d': `${index * 0.12}s` } as CSSProperties} />
          <circle r="3.5"><animateMotion dur="2.4s" begin={`${index * 0.45}s`} repeatCount="indefinite" path={d} /></circle>
        </g>
      })}
      {FLOW_M_GUESTS.map((group, index) => {
        const [x, y] = group.at
        const from = FLOW_M_HUB.bottom, to = y - 50, mid = (from + to) / 2
        const d = `M${group.from} ${from} C ${group.from} ${mid + 14}, ${x} ${mid - 14}, ${x} ${to}`
        return <g key={group.name}>
          <path d={d} pathLength={1} style={{ '--d': `${0.9 + index * 0.15}s` } as CSSProperties} />
          <circle r="3.5"><animateMotion dur="2.4s" begin={`${1.2 + index * 0.45}s`} repeatCount="indefinite" path={d} /></circle>
        </g>
      })}
    </svg>
    {FLOW_M_FNS.map((item, index) => <div className="nl-flow-m-fn" key={item.name} style={{ ...flowAt(item.at), '--i': index } as CSSProperties}>
      <i style={{ background: item.tone }} /><b>{item.name}</b><small>{item.when}</small>
    </div>)}
    <div className="nl-flow-m-hub">
      <span className="nl-paper-mono nl-flow-mono" aria-hidden="true">A<i />M</span>
      <span>Your invitation</span>
      <strong>Aarav &amp; Meera</strong>
      <code>shaadiinvites.in/aarav-weds-meera</code>
      <ul><li>4 functions</li><li>Film and song</li><li>Venue maps</li><li>RSVP</li></ul>
    </div>
    {FLOW_M_GUESTS.map((group, index) => <div className="nl-flow-m-guest" key={group.name} style={{ ...flowAt(group.at), '--i': index } as CSSProperties}>
      <span className="nl-avatars">{group.initials.map(letter => <i key={letter}>{letter}</i>)}</span>
      <b>{group.name}</b>
      <small>{group.note}</small>
    </div>)}
  </div>
}

const COMPARE = [
  { label: 'Opening film and music', us: true },
  { label: 'Every function with its own venue map', us: true },
  { label: 'Live countdown to the day', us: true },
  { label: 'Guests RSVP from the invitation', us: true },
  { label: 'Change details after sending', us: true },
  { label: 'Reaches every relative instantly', us: true },
  { label: 'Feels personal and keepsake-worthy', us: true },
]

const STEPS = [
  { title: 'Choose your design', text: 'Open any design on a live phone and pick the one that feels like you.' },
  { title: 'Message us on WhatsApp', text: 'Send names, families, functions, venues and your song. Voice notes are welcome.' },
  { title: 'Get your invitation free to preview', text: 'Our team builds it by hand and sends you the live link. No payment yet.' },
  { title: 'Pay only if you are convinced', text: 'Love it? Pay and share it with everyone. Not sure? There is nothing to pay.' },
]

const FAQS = [
  { q: 'How do I order an invitation?', a: 'Choose a design from the collection and message us on WhatsApp. We confirm your package, collect your details and send you a first preview to approve.' },
  { q: 'Who fills in our details?', a: 'Our team does. Send names, families, functions and venues in any format you like, and we place every line on the invitation for you.' },
  { q: 'How do guests open it?', a: 'You share one link on WhatsApp. It opens in the phone’s browser, so guests do not need an app or an account.' },
  { q: 'How many functions can we add?', a: 'Haldi, mehndi, sangeet, wedding, reception and more. Each function gets its own date, time and venue map on the same invitation.' },
  { q: 'Can we change details after sending the link?', a: 'Yes. If a time or venue changes, we update the invitation and everyone sees the new details on the same link.' },
  { q: 'Can we use our own song?', a: 'Yes. Send us the song and we set it to play softly as the invitation opens.' },
  { q: 'Do guests RSVP from the invitation?', a: 'Yes. Guests confirm from the invitation itself, so you are not chasing replies across family groups.' },
  { q: 'Can we see a design before choosing?', a: 'Every design in the collection opens as a live invitation on a phone, so you can tap through it before you decide.' },
]

function Icon({ name }: { name: 'arrow' | 'play' | 'check' | 'dash' | 'close' | 'whatsapp' | 'up' | 'turn' | 'search' | 'heart' | 'eye' }) {
  if (name === 'whatsapp') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" /></svg>
  const paths = {
    arrow: 'M5 12h14M13 6l6 6-6 6',
    play: 'M8 5v14l11-7Z',
    check: 'm5 12.5 4.2 4L19 7',
    dash: 'M7 12h10',
    close: 'M6 6l12 12M18 6 6 18',
    up: 'M12 19V5M6 11l6-6 6 6',
    turn: 'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4',
    search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.5 15.5 20 20',
    heart: 'M12 20s-7.5-4.6-7.5-10.1A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.5 2.7C19.5 15.4 12 20 12 20Z',
    eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

function Lines({ children, as: Tag = 'h2', className }: { children: ReactNode[]; as?: 'h1' | 'h2' | 'h3'; className?: string }) {
  return <Tag className={className} data-lines>
    {children.map((line, index) => <span className="nl-line" key={index}><span className="nl-line-inner">{line}</span></span>)}
  </Tag>
}

function Phone({ video, poster, className = '', children }: { video?: string; poster?: string; className?: string; children?: ReactNode }) {
  return <div className={`nl-phone ${className}`}>
    <div className="nl-phone-screen">
      {children ?? (video
        ? <video src={video} poster={poster} muted loop playsInline autoPlay preload="metadata" />
        : <img src={poster} alt="" />)}
      <span className="nl-phone-island" />
    </div>
  </div>
}

function Showcase({ templates, onOpen }: { templates: InvitationTemplate[]; onOpen: (template: InvitationTemplate) => void }) {
  const [slide, setSlide] = useState(0)
  const [tracking, setTracking] = useState(false)
  const flow = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)
  const drag = useRef<{ x: number; slide: number; moved: boolean } | null>(null)
  const dragged = useRef(false)
  const count = templates.length
  const centered = Math.round(slide) % (count || 1)
  const go = (step: number) => setSlide(current => (Math.round(current) + step + count) % count)
  const slideNow = useRef(slide)
  useEffect(() => { slideNow.current = slide }, [slide])

  useEffect(() => {
    const deck = flow.current
    const element = deck?.closest<HTMLElement>('.nl-showcase')
    if (!deck || !element || count < 2) return
    let settle = 0
    let gesture: { start: number; travel: number; dx: number; dy: number; axis: 'x' | 'y' | null } | null = null
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return
      const width = deck.clientWidth
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? width : 1
      const dx = event.deltaX * unit
      const dy = event.deltaY * unit
      if (!gesture) gesture = { start: Math.round(slideNow.current), travel: 0, dx: 0, dy: 0, axis: null }
      gesture.dx += Math.abs(dx)
      gesture.dy += Math.abs(dy)
      if (!gesture.axis && gesture.dx + gesture.dy >= 12) gesture.axis = gesture.dx > gesture.dy * 1.3 ? 'x' : 'y'
      window.clearTimeout(settle)
      settle = window.setTimeout(() => {
        const done = gesture
        gesture = null
        if (!done || (!done.travel && done.axis !== 'x')) return
        const steps = done.axis === 'y' || Math.abs(done.travel) < .08 ? 0 : Math.sign(done.travel) * Math.max(1, Math.round(Math.abs(done.travel)))
        setTracking(false)
        setSlide(((done.start + steps) % count + count) % count)
      }, 160)
      if (gesture.axis === 'y') {
        if (gesture.travel) { gesture.travel = 0; setTracking(false); setSlide(gesture.start % count) }
        return
      }
      if (!gesture.axis && Math.abs(dx) <= Math.abs(dy)) return
      if (event.cancelable) event.preventDefault()
      gesture.travel += dx / Math.max(70, width * 0.12)
      setTracking(true)
      setSlide(((gesture.start + gesture.travel) % count + count) % count)
    }
    element.addEventListener('wheel', onWheel, { passive: false })
    return () => { window.clearTimeout(settle); element.removeEventListener('wheel', onWheel) }
  }, [count])

  return <section className="nl-showcase" id="popular" aria-label="Most popular invitation designs">
    <div className="nl-showcase-head">
      <Lines as="h2">{['Most popular designs']}</Lines>
    </div>
    <>
      <div className="nl-flow-deck" ref={flow} data-tracking={tracking} tabIndex={0}
        onKeyDown={event => { if (event.key === 'ArrowLeft') go(-1); if (event.key === 'ArrowRight') go(1) }}
        onPointerDown={event => {
          if (event.pointerType !== 'mouse' || event.button !== 0 || count < 2) return
          drag.current = { x: event.clientX, slide, moved: false }
          dragged.current = false
        }}
        onPointerMove={event => {
          const state = drag.current
          if (!state) return
          const dx = event.clientX - state.x
          if (!state.moved && Math.abs(dx) < 6) return
          state.moved = true
          setTracking(true)
          const unit = Math.max(80, event.currentTarget.clientWidth * 0.157)
          setSlide((((state.slide - dx / unit) % count) + count) % count)
        }}
        onPointerUp={() => {
          if (!drag.current) return
          dragged.current = drag.current.moved
          drag.current = null
          setTracking(false)
          setSlide(current => Math.round(current) % count)
        }}
        onPointerLeave={() => {
          if (!drag.current) return
          drag.current = null
          setTracking(false)
          setSlide(current => Math.round(current) % count)
        }}
        onTouchStart={event => { touchX.current = event.touches[0].clientX }}
        onTouchEnd={event => {
          if (touchX.current === null) return
          const dx = event.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
          touchX.current = null
        }}>
        {templates.map((template, index) => {
          const ahead = (index - slide + count) % count
          const offset = ahead > count / 2 ? ahead - count : ahead
          const depth = Math.abs(offset)
          if (depth > 7) return null
          const x = Math.sign(offset) * 44 * (1 - Math.exp(-depth / 2.8))
          const isCenter = centered === index
          return <button type="button" key={template.id} className="nl-cover" data-center={isCenter}
            style={{ left: `${50 + x}%`, zIndex: 8 - Math.round(depth), opacity: 1 / (1 + depth * 0.32),
              transform: `translate(-50%, -50%) perspective(800px) rotateY(${Math.sign(offset) * -Math.min(depth * 29, 68)}deg) scale(${1 / (1 + depth * 0.28)})` }}
            tabIndex={isCenter ? 0 : -1}
            aria-label={`${isCenter ? 'Preview' : 'Show'} ${template.name}`}
            onClick={() => {
              if (dragged.current) { dragged.current = false; return }
              if (isCenter) onOpen(template)
              else setSlide(index)
            }}>
            {isCenter && POPULAR_FILMS[template.id]
              ? <video src={POPULAR_FILMS[template.id]} poster={TEMPLATE_INTRO_IMAGES[template.id] ?? template.thumbnail_url} muted loop playsInline autoPlay />
              : <img src={TEMPLATE_INTRO_IMAGES[template.id] ?? template.thumbnail_url} alt="" loading="lazy" />}
            <span className="nl-cover-name">{template.name}</span>
            {isCenter && POPULAR_FILMS[template.id] && <span className="nl-cover-chip" aria-hidden="true"><Icon name="eye" />Preview</span>}
            {isCenter && <span className="nl-cover-open">Open preview</span>}
          </button>
        })}
        {count > 1 && ([-1, 1] as const).map(step => <button type="button" key={step}
          className={`nl-cover-arrow ${step < 0 ? 'is-prev' : 'is-next'}`}
          aria-label={step < 0 ? 'Previous design' : 'Next design'} onClick={() => go(step)}>
          <Icon name="arrow" />
        </button>)}
      </div>
      <div className="nl-cover-dots">{templates.map((template, index) => <button type="button" key={template.id}
        aria-current={centered === index} aria-label={`Show ${template.name}`} onClick={() => setSlide(index)} />)}</div>
    </>
  </section>
}

const CATALOG_SHOTS = '/landing/new-landing/catalog/'

// Designs whose sheet screenshot is replaced by a custom image (none need it now that real captures exist).
const SHEET_ART: Record<number, { src: string; style?: CSSProperties }> = {
  29: { src: '/templates/darwaza/mahal-bg.webp', style: { objectPosition: '50% 50%' } },
}

const fallBackTo = (src: string) => (event: SyntheticEvent<HTMLImageElement>) => {
  if (event.currentTarget.src.endsWith(src)) return
  event.currentTarget.src = src
}

function Collection({ templates, loading, error, onOpen }: {
  templates: InvitationTemplate[]; loading: boolean; error: string; onOpen: (template: InvitationTemplate) => void
}) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [sort, setSort] = useState('featured')
  const [favorites, setFavorites] = useState<number[]>([])
  const categories = ['All', ...new Set(templates.map(template => template.category).filter(Boolean))]
  const ordered = sort === 'name' ? [...templates].sort((a, b) => a.name.localeCompare(b.name)) : templates
  const shown = ordered.filter(template => (category === 'All' || template.category === category)
    && `${template.name} ${template.category}`.toLowerCase().includes(query.toLowerCase())
    && (sort !== 'favorites' || favorites.includes(template.id)))
  const groups = [...new Set(shown.map(template => template.category || 'More designs'))]
    .map(label => ({ label, items: shown.filter(template => (template.category || 'More designs') === label) }))
  const reset = () => { setCategory('All'); setQuery(''); setSort('featured') }

  return <section className="nl-catalog" id="collection" aria-labelledby="nl-catalog-title">
    <div className="nl-catalog-head"><Lines>{['The invitation collection']}</Lines></div>
    {SHOW_PRICING && <a className="nl-promo nl-catalog-offer" href={whatsapp(`Hi! I would like a wedding invitation at the launch offer of ₹${OFFER.now}.`)} target="_blank" rel="noreferrer">
      <span className="nl-promo-frame" />
      <span className="nl-promo-body">
        <span className="nl-promo-head"><span className="nl-offer-tag">Launch offer</span><span className="nl-promo-limited">Limited period</span></span>
        <span className="nl-catalog-offer-line">Everything at <b>₹{OFFER.now}</b></span>
        <span className="nl-promo-note">Every design in the collection, delivered the same day</span>
        <FreeClaim />
      </span>
    </a>}
    <div className="nl-catalog-tools">
      <div className="nl-chips" role="group" aria-label="Design categories">
        {categories.map(label => <button type="button" key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>{label === 'All' ? 'All designs' : label}</button>)}
      </div>
      <div className="nl-catalog-order">
        <button type="button" className="nl-catalog-search-toggle" aria-label="Search designs" aria-expanded={searchOpen}
          onClick={() => { if (searchOpen) setQuery(''); setSearchOpen(!searchOpen) }}><Icon name="search" /></button>
        <span>{shown.length} {shown.length === 1 ? 'design' : 'designs'}</span>
        <select aria-label="Sort designs" value={sort} onChange={event => setSort(event.target.value)}>
          <option value="featured">Featured</option>
          <option value="name">Name: A–Z</option>
          <option value="favorites">Your favourites</option>
        </select>
      </div>
    </div>
    {searchOpen && <label className="nl-catalog-search">
      <Icon name="search" />
      <input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Find your invitation…" aria-label="Search designs" />
      <button type="button" onClick={() => { setQuery(''); setSearchOpen(false) }} aria-label="Close search"><Icon name="close" /></button>
    </label>}
    <div className="nl-catalog-grid">
      {!loading && !error && groups.map(group => <div className="nl-catalog-group" key={group.label}>
        <h3 className="nl-catalog-group-title">{group.label}</h3>
        <div className="nl-catalog-row">
      {group.items.map(template => {
        const design = designs.find(item => item.id === template.id)
        const liked = favorites.includes(template.id)
        return <article className="nl-catalog-card" key={template.id} data-template={template.id}>
          <div className="nl-catalog-stage">
            <button type="button" className="nl-catalog-pair" aria-label={`Preview ${template.name}`} onClick={() => onOpen(template)}>
              <span className="nl-catalog-sheet">{SHEET_ART[template.id]
                ? <img src={SHEET_ART[template.id].src} alt="" loading="lazy" decoding="async" style={SHEET_ART[template.id].style} />
                : <img src={`${CATALOG_SHOTS}${template.id}-sheet.jpg`} alt="" loading="lazy" decoding="async" onError={fallBackTo(template.thumbnail_url)} />}</span>
              <span className="nl-catalog-handset"><img src={`${CATALOG_SHOTS}${template.id}-phone.jpg`} alt="" loading="lazy" decoding="async" onError={fallBackTo(template.thumbnail_url)} /></span>
            </button>
            {template.category && <span className="nl-catalog-label">{template.category}</span>}
            <button type="button" className="nl-catalog-heart" aria-label={`Favourite ${template.name}`} aria-pressed={liked}
              onClick={() => setFavorites(current => liked ? current.filter(id => id !== template.id) : [...current, template.id])}>
              <Icon name="heart" />
            </button>
          </div>
          <button type="button" className="nl-catalog-name" onClick={() => onOpen(template)}>{template.name}</button>
          {design && <p className="nl-catalog-description">{design.description}</p>}
          <p className="nl-catalog-free"><FreeClaim /></p>
          {SHOW_CARD_PRICES && <p className="nl-catalog-price"><s>₹{listPrice(template.id)}</s><b>₹{OFFER.now}</b><span>Launch offer</span></p>}
          <div className="nl-catalog-actions">
            <button type="button" onClick={() => onOpen(template)}><Icon name="eye" />Live preview</button>
            <a href={whatsapp(`Hi! I would like the ${template.name} design for our wedding invitation.`)} target="_blank" rel="noreferrer"><Icon name="whatsapp" />Get this design</a>
          </div>
        </article>
      })}
        </div>
      </div>)}
    </div>
    {loading && <p className="nl-catalog-empty">Loading designs…</p>}
    {error && <p className="nl-catalog-empty">The designs could not load right now. Message us on WhatsApp and we will send you the full collection.</p>}
    {!loading && !error && shown.length === 0 && <div className="nl-catalog-empty">
      <p>No designs match this selection yet.</p>
      <button type="button" className="nl-btn nl-btn-ghost nl-btn-small" onClick={reset}>Explore all designs</button>
    </div>}
  </section>
}

// The picked design (Punjabi Heritage) sits in the second row so the tap lands on screen after the browse.
const RANGE_IDS = [2, 28, 29, 3, 5, 21, 4, 6, 7, 13, 14, 15, 17, 19, 20, 1, 22, 23, 24, 25, 26, 27]
const PICKED = 21
// Real captures of /punjabi-heritage: the opening, then four sections stacked in one 9:16 strip.
const PICKED_COVER = `${ART}punjabi-heritage-cover.jpg`
const PICKED_SITE = `${ART}punjabi-heritage-site.jpg`
const RANGE = RANGE_IDS.map(id => ({ id, name: designs.find(design => design.id === id)?.name ?? '' }))

const BURST = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]

function HeartBurst({ big = false }: { big?: boolean }) {
  return <span className={`nl-burst${big ? ' is-big' : ''}`}>
    {BURST.map(index => <i key={index} style={{ '--a': `${index * 30 + (index % 2) * 11}deg`, '--d': [1, .7, .86][index % 3], '--s': [1, .75, .9][(index + 1) % 3] } as CSSProperties} />)}
  </span>
}

function TabletScreen({ step }: { step: number }) {
  const at = (index: number) => step === index ? 'now' : step > index ? 'past' : 'next'
  return <>
    <div className="nl-tab-scene nl-range" data-at={at(0)}>
      <header className="nl-range-head">
        <span>Choose your design</span>
        <div className="nl-range-chips"><b>All</b><i>Floral</i><i>Royal</i><i>Destination</i><i>Islamic</i></div>
      </header>
      <div className="nl-range-window">
        <div className="nl-range-track">{RANGE.map(pick => <figure key={pick.id} data-picked={pick.id === PICKED}>
          <img src={`${CATALOG_SHOTS}${pick.id}-phone.jpg`} alt="" loading="lazy" decoding="async" />
          <figcaption>{pick.name}</figcaption>
          {pick.id === PICKED && <><span className="nl-range-tap" /><HeartBurst /></>}
        </figure>)}</div>
      </div>
      <div className="nl-range-sheet">
        <img src={`${CATALOG_SHOTS}${PICKED}-phone.jpg`} alt="" loading="lazy" decoding="async" />
        <div><small>You picked</small><b>Punjabi Heritage</b></div>
        <span className="nl-range-wa"><Icon name="whatsapp" />WhatsApp us</span>
      </div>
    </div>

    <div className="nl-tab-scene nl-tchat" data-at={at(1)}>
      <header className="nl-chat-bar"><span className="nl-chat-avatar"><LogoMark /></span><div><b>Shaadi Invites</b><small>online</small></div></header>
      <div className="nl-tchat-thread">
        <p className="nl-tchat-out nl-tchat-pick"><img src={`${CATALOG_SHOTS}${PICKED}-phone.jpg`} alt="" loading="lazy" decoding="async" /><span>Hi! We would love <b>Punjabi Heritage</b> for our wedding</span></p>
        <p className="nl-tchat-in">Lovely choice! Share your details, or simply send a soft copy of your card.</p>
        <p className="nl-tchat-out">Arjun &amp; Simran<br />Sunday, 14 February 2027<br />Sandhu Haveli, Patiala</p>
        <p className="nl-tchat-out nl-tchat-file">
          <span className="nl-tchat-card"><em>A &amp; S</em><i /><i /><i /></span>
          <span><b>Our wedding card.pdf</b><small>2 pages · soft copy</small></span>
        </p>
        <p className="nl-tchat-in nl-tchat-reply"><span className="nl-tchat-dots"><i /><i /><i /></span><span>All received! Your invitation will be ready today.</span></p>
      </div>
    </div>

    <div className="nl-tab-scene nl-tready" data-at={at(2)}>
      <div className="nl-tdeliver">
        <header className="nl-chat-bar"><span className="nl-chat-avatar"><LogoMark /></span><div><b>Shaadi Invites</b><small>online</small></div></header>
        <div className="nl-tchat-thread">
          <p className="nl-tchat-out nl-tdeliver-sent">Arjun &amp; Simran<br />Sunday, 14 February 2027<br />Sandhu Haveli, Patiala</p>
          <p className="nl-tchat-in nl-tdeliver-link">
            <span className="nl-tdeliver-preview">
              <img src={PICKED_COVER} alt="" loading="lazy" decoding="async" />
              <span><b>Arjun &amp; Simran · Wedding invitation</b><small>shaadiinvites.in</small></span>
            </span>
            <span className="nl-tdeliver-url">shaadiinvites.in/punjabi-heritage</span>
            <span>Your invitation is ready! Same day, as promised.</span>
            <span className="nl-range-tap" />
          </p>
        </div>
      </div>
    </div>
  </>
}

// The face the tablet flips to: the delivered link opened in a browser.
function TabletBrowser() {
  return <div className="nl-tbrowser">
        <div className="nl-tready-bar">
          <span className="nl-tready-lights"><i /><i /><i /></span>
          <span className="nl-tready-url"><span>shaadiinvites.in/punjabi-heritage</span></span>
        </div>
        <span className="nl-tready-load" />
        <div className="nl-tbrowser-view">
          <img className="nl-tbrowser-blur" src={PICKED_COVER} alt="" loading="lazy" decoding="async" />
          <div className="nl-tbrowser-page"><div className="nl-tbrowser-track">
            {[0, 1].map(copy => <img key={copy} src={PICKED_SITE} alt="" loading="lazy" decoding="async" />)}
          </div></div>
        </div>
        <span className="nl-tready-stamp"><Icon name="check" />Same day delivery</span>
        <HeartBurst big />
  </div>
}

function StatusBar({ light = false }: { light?: boolean }) {
  return <div className={`nl-sb${light ? ' is-light' : ''}`}><b>9:41</b><span><i /><i /><i /><em /></span></div>
}

const FOLD_EDGE = [-7, -5, -3, -1, 1, 3, 5, 7].map(step => step / 16)

function FoldEdge() {
  return <>{FOLD_EDGE.map(z => <i key={z} className="nl-fold-edge" style={{ '--z': z } as CSSProperties} />)}</>
}

function HeroFold() {
  const device = useRef<HTMLDivElement>(null)

  // Screens are laid out at a fixed 300px width and scaled to the panel, so the text keeps its proportions.
  useEffect(() => {
    const element = device.current
    if (!element) return
    const fit = () => element.style.setProperty('--k', String(element.offsetWidth / 2 * 0.93 / 300))
    fit()
    const size = new ResizeObserver(fit)
    size.observe(element)
    return () => size.disconnect()
  }, [])

  return <div className="nl-fold" ref={device}>
    <div className="nl-fold-r">
      <FoldEdge />
      <div className="nl-fold-face nl-fold-front">
        <div className="nl-fold-ui nl-fold-site">
          <div className="nl-fold-track">
            {[0, 1].map(copy => <div className="nl-fold-page" key={copy}><img src={MAJESTIC_SITE} alt="" /></div>)}
          </div>
          <StatusBar />
        </div>
      </div>
      <div className="nl-fold-face nl-fold-back nl-fold-cam">
        <span className="nl-fold-bump"><i /><i /><b /></span>
        <LogoMark />
      </div>
    </div>
    <div className="nl-fold-l">
      <FoldEdge />
      <div className="nl-fold-face nl-fold-front">
        <div className="nl-fold-ui">
          <video src={HERO_FILM.video} poster={HERO_FILM.poster} muted loop playsInline autoPlay preload="metadata" />
          <StatusBar />
          <div className="nl-fold-title">
            <small>We are getting married</small>
            <b>Adil</b>
            <i>&amp;</i>
            <b>Sana</b>
            <span>10 April 2027</span>
          </div>
        </div>
      </div>
      <div className="nl-fold-face nl-fold-back">
        <div className="nl-fold-ui nl-fold-cover">
          <img src={HERO_FILM.poster} alt="" />
          <StatusBar />
          <div className="nl-fold-cv">
            <small>The wedding of</small>
            <b>Adil <i>&amp;</i> Sana</b>
            <span>10 · 04 · 2027</span>
            <em>Tap to open</em>
          </div>
        </div>
      </div>
    </div>
  </div>
}

export default function NewLanding() {
  const root = useRef<HTMLDivElement>(null)
  const lenis = useRef<Lenis | null>(null)
  const [templates, setTemplates] = useState<InvitationTemplate[]>([])
  const [catalogLoading, setCatalogLoading] = useState(true)
  const [catalogError, setCatalogError] = useState('')
  const [preview, setPreview] = useState<InvitationTemplate | null>(null)
  const [previewLoaded, setPreviewLoaded] = useState(false)
  const [fullPreview, setFullPreview] = useState(false)
  const [step, setStep] = useState(0)
  const stepRef = useRef(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  useLayoutEffect(() => {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = FONT_URL
    document.head.append(link)
    const previousTitle = document.title
    document.title = 'Shaadi Invites | Wedding invitations that feel like falling in love'
    return () => { link.remove(); document.title = previousTitle }
  }, [])

  useEffect(() => {
    let cancelled = false
    loadTemplateCatalog(true).then(items => { if (!cancelled) setTemplates(items) })
      .catch(error => { if (!cancelled) setCatalogError(error instanceof Error ? error.message : 'Could not load designs.') })
      .finally(() => { if (!cancelled) setCatalogLoading(false) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    const html = document.documentElement
    const previous = html.style.overscrollBehaviorX
    html.style.overscrollBehaviorX = 'none'
    return () => { html.style.overscrollBehaviorX = previous }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9 })
    lenis.current = instance
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis.current = null
    }
  }, [])

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointerFine = window.matchMedia('(pointer: fine)').matches

    if (reduce) {
      root.current?.querySelectorAll('[data-inview]').forEach(element => element.classList.add('is-in'))
      stepRef.current = 2
      setStep(2)
      return
    }

    // Hero entrance, staged like lights coming up on a set: room, spotlight, stand, the folded phone descends
    // and opens like a book, then headline, copy, actions and nav.
    const hero = gsap.timeline({ defaults: { ease: 'power4.out' } })
    hero
      .from('.nl-set', { autoAlpha: 0, duration: 1.6, ease: 'power2.out' })
      .from('.nl-stand', { y: 40, autoAlpha: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06 }, 0.45)
      .from('.nl-scene-light', { autoAlpha: 0, scaleY: 0.4, transformOrigin: '50% 0%', duration: 1.8, ease: 'expo.out' }, 0.75)
      .from('.nl-hero-rest', { y: -140, autoAlpha: 0, duration: 1.8, ease: 'expo.out' }, 0.75)
      .from('.nl-hero-cast', { scaleX: 0.2, autoAlpha: 0, duration: 1.8, ease: 'expo.out' }, 0.75)
      .fromTo('.nl-fold',
        { xPercent: -25, rotationX: 8, rotationY: -26, '--fold': '180deg', '--gl': '15%' },
        { xPercent: 0, rotationX: 3, rotationY: -7, '--fold': '0deg', '--gl': '85%', duration: 2, ease: 'power3.inOut' }, 2)
      .from('.nl-hero .nl-line-inner', { yPercent: 150, filter: 'blur(8px)', duration: 1.2, stagger: 0.12, clearProps: 'filter' }, 1)
      .from('.nl-nav', { yPercent: -100, autoAlpha: 0, duration: 1, ease: 'power3.out' }, 1.4)
      .from('.nl-hero-lede', { y: 22, autoAlpha: 0, filter: 'blur(6px)', duration: 1, clearProps: 'filter' }, 1.5)
      .from('.nl-hero .nl-promo', { y: 24, scale: 0.9, autoAlpha: 0, duration: 1, ease: 'back.out(1.8)' }, 1.6)      .from('.nl-hero-actions > *', { y: 18, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 1.75)
      .from('.nl-hero-trust li', { y: 12, autoAlpha: 0, duration: 0.8, stagger: 0.07 }, 1.95)
      .from('.nl-hero-tag', { x: -18, autoAlpha: 0, duration: 1 }, 2.3)

    gsap.to('.nl-hero-rest', { y: -16, duration: 3.8, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2.8 })
    gsap.to('.nl-hero-cast', { scaleX: 0.82, opacity: 0.6, duration: 3.8, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2.8 })
    gsap.to('.nl-scene', { scale: 1.04, yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.nl-hero', start: 'top top', end: 'bottom top', scrub: 1 } })
    gsap.to('.nl-hero-copy', { yPercent: -18, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: '.nl-hero', start: 'top top', end: 'bottom top', scrub: 1 } })

    // Soft candlelight drifts behind the page as it scrolls.
    gsap.to('.nl-sunlight', { xPercent: 18, yPercent: -26, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 2 } })

    gsap.utils.toArray<HTMLElement>('[data-lines]').forEach(heading => {
      if (heading.closest('.nl-hero')) return
      gsap.from(heading.querySelectorAll('.nl-line-inner'), { yPercent: 110, duration: 1.05, ease: 'power4.out', stagger: 0.1, scrollTrigger: { trigger: heading, start: 'top 85%', once: true } })
    })
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(element => {
      gsap.from(element, { y: 30, autoAlpha: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } })
    })
    gsap.utils.toArray<HTMLElement>('[data-inview]').forEach(element => {
      ScrollTrigger.create({ trigger: element, start: 'top 80%', once: true, onEnter: () => element.classList.add('is-in') })
    })
    gsap.utils.toArray<HTMLElement>('[data-clip]').forEach(figure => {
      gsap.fromTo(figure, { clipPath: 'inset(14% 10% 14% 10% round 30px)' }, { clipPath: 'inset(0% 0% 0% 0% round 30px)', ease: 'none', scrollTrigger: { trigger: figure, start: 'top 90%', end: 'top 30%', scrub: 1 } })
    })
    gsap.utils.toArray<HTMLElement>('[data-speed]').forEach(layer => {
      const speed = Number(layer.dataset.speed)
      gsap.to(layer, { yPercent: speed * -100, ease: 'none', scrollTrigger: { trigger: layer.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1.2 } })
    })

    // The first time the last step is reached, the page holds on it until the delivery has played through
    // (WhatsApp link, spin, address, site), so a fast scroll can't skip past it.
    let delivered = false
    let holdTimer = 0
    const blockScroll = (event: Event) => event.preventDefault()
    const blockKeys = (event: KeyboardEvent) => {
      if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'End', 'Home'].includes(event.key)) event.preventDefault()
    }
    const release = () => {
      window.clearTimeout(holdTimer)
      document.documentElement.style.overflow = ''
      window.removeEventListener('wheel', blockScroll)
      window.removeEventListener('touchmove', blockScroll)
      window.removeEventListener('keydown', blockKeys)
      lenis.current?.start()
    }
    const holdForDelivery = (self: ScrollTrigger) => {
      const y = self.start + (self.end - self.start) * 0.86
      if (lenis.current) { lenis.current.scrollTo(y, { immediate: true, force: true }); lenis.current.stop() }
      else window.scrollTo(0, y)
      document.documentElement.style.overflow = 'hidden'
      window.addEventListener('wheel', blockScroll, { passive: false })
      window.addEventListener('touchmove', blockScroll, { passive: false })
      window.addEventListener('keydown', blockKeys)
      holdTimer = window.setTimeout(release, 7200)
    }

    // The section holds while the three steps play, then releases.
    const turn = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.nl-story',
        start: 'top top',
        end: () => `+=${window.innerHeight * 2}`,
        pin: '.nl-story-stage',
        scrub: 1,
        anticipatePin: 1,
        refreshPriority: 2,
        onUpdate: self => {
          const next = self.progress < 0.3 ? 0 : self.progress < 0.7 ? 1 : 2
          gsap.set('.nl-story-progress i', { scaleY: self.progress })
          if (next !== stepRef.current) { stepRef.current = next; setStep(next) }
          if (next === 2 && !delivered) { delivered = true; holdForDelivery(self) }
        },
      },
    })
    turn
      .fromTo('.nl-tablet', { scale: 0.94, rotationX: 10, transformPerspective: 1400 }, { scale: 1, rotationX: 0, duration: 0.4, ease: 'power2.out' }, 0)
      .to({}, { duration: 0.6 })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)
    const cleanup = () => { window.removeEventListener('load', refresh); release() }

    if (!pointerFine) return cleanup

    const scene = root.current?.querySelector<HTMLElement>('.nl-hero')
    const layers = gsap.utils.toArray<HTMLElement>('[data-depth]').map(layer => ({
      depth: Number(layer.dataset.depth),
      x: gsap.quickTo(layer, 'x', { duration: 1, ease: 'power3.out' }),
      y: gsap.quickTo(layer, 'y', { duration: 1, ease: 'power3.out' }),
    }))
    const move = (event: PointerEvent) => {
      const offsetX = event.clientX - window.innerWidth / 2
      const offsetY = event.clientY - window.innerHeight / 2
      layers.forEach(layer => { layer.x(offsetX * layer.depth); layer.y(offsetY * layer.depth) })
    }
    scene?.addEventListener('pointermove', move)
    gsap.utils.toArray<HTMLElement>('[data-magnetic]').forEach(element => {
      const x = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' })
      const y = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' })
      element.addEventListener('pointermove', event => {
        const rect = element.getBoundingClientRect()
        x((event.clientX - rect.left - rect.width / 2) * 0.22)
        y((event.clientY - rect.top - rect.height / 2) * 0.3)
      })
      element.addEventListener('pointerleave', () => { x(0); y(0) })
    })
    return () => { cleanup(); scene?.removeEventListener('pointermove', move) }
  }, { scope: root })

  // The catalog grows the page once designs arrive, so later scroll scenes need fresh positions.
  useEffect(() => {
    if (!templates.length) return
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [templates.length])

  useEffect(() => {
    const layer = root.current?.querySelector<HTMLElement>('.nl-heart-field.is-fixed')
    const quiet = [document.getElementById('collection'), root.current?.querySelector<HTMLElement>('.nl-flow')]
    if (!layer || quiet.some(section => !section)) return
    let frame = 0
    const update = () => {
      frame = 0
      quiet.forEach((section, index) => {
        const { top, bottom } = section!.getBoundingClientRect()
        layer.style.setProperty(`--gap${index}-top`, `${top}px`)
        layer.style.setProperty(`--gap${index}-bottom`, `${bottom}px`)
      })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const size = new ResizeObserver(schedule)
    quiet.forEach(section => size.observe(section!))
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      size.disconnect()
    }
  }, [])

  const previewData = preview ? invitationExample(preview.id) : undefined
  const previewSrc = previewData ? '/client/live-preview' : preview?.preview_url ?? '/client/live-preview'

  useLayoutEffect(() => {
    if (!previewData) return
    try { sessionStorage.setItem('shaadi-client-live-preview', JSON.stringify(previewData)) } catch { /* Preview still opens with template defaults. */ }
  }, [previewData])

  useEffect(() => {
    if (!preview) return
    lenis.current?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setPreview(null) }
    window.addEventListener('keydown', onKey)
    return () => {
      lenis.current?.start()
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [preview])

  function go(id: string) {
    const target = document.getElementById(id)
    if (!target) return
    if (lenis.current) lenis.current.scrollTo(target, { offset: -70, duration: 1.6 })
    else target.scrollIntoView({ behavior: 'smooth' })
  }

  function openPreview(template: InvitationTemplate) {
    setPreviewLoaded(false)
    setFullPreview(window.matchMedia('(max-width: 760px)').matches)
    setPreview(template)
  }

  return <div className="nl-page" ref={root}>
    <div className="nl-sunlight-layer" aria-hidden="true"><div className="nl-sunlight"><span /><span /><span /><span /><span /><span /></div></div>
    <HeartField page />
    <header className="nl-nav">
      <a className="nl-brand" href="/" aria-label="Shaadi Invites home">
        <Logo />
      </a>
      <nav aria-label="Sections">
        <button type="button" onClick={() => go('collection')}>Designs</button>
        <button type="button" onClick={() => go('inside')}>What’s inside</button>
        <button type="button" onClick={() => go('how')}>How it works</button>
        <button type="button" onClick={() => go('questions')}>Questions</button>
      </nav>
      <div className="nl-nav-end">
        <a className="nl-btn nl-btn-small" href={whatsapp()} target="_blank" rel="noreferrer">Start your card</a>
      </div>
    </header>

    <main>
      <section className="nl-hero">
        <div className="nl-scene" aria-hidden="true">
          <div className="nl-set" />
          <div className="nl-scene-light" />
          <HeartField />
          <div className="nl-hero-phone" data-depth="0.012">
            <span className="nl-hero-cast" />
            <span className="nl-stand nl-stand-top" />
            <div className="nl-hero-rest">
              <HeroFold />            </div>
            <span className="nl-stand nl-stand-front" />
            <div className="nl-hero-tag">
              <span className="nl-eq"><b /><b /><b /><b /></span>
              <span><small>Now playing</small><b>Your song</b></span>
            </div>
          </div>
        </div>
        <div className="nl-hero-wash" aria-hidden="true" />

        <div className="nl-hero-copy">
          <Lines as="h1">{['Wedding invitations', 'that feel like', 'falling in love.']}</Lines>
          <p className="nl-hero-lede">An opening film, your song and every function, on one link your whole family opens on WhatsApp.</p>
          {SHOW_HERO_OFFER && <Offer />}
          <div className="nl-hero-actions">
            <button type="button" className="nl-btn" data-magnetic onClick={() => go('collection')}>Choose your design</button>
            <button type="button" className="nl-text-link" onClick={() => go('story')}><span className="nl-play"><Icon name="play" /></span>Watch one open</button>
          </div>
          <FreeClaim className="nl-promo-free nl-hero-free" />
          <ul className="nl-hero-trust">
            <li>No app for guests</li>
            <li>Opens on every phone</li>
            <li>Change it anytime</li>
          </ul>
        </div>
      </section>

      <Showcase templates={POPULAR_IDS.flatMap(id => templates.find(template => template.id === id) ?? [])} onOpen={openPreview} />

      <Collection templates={templates} loading={catalogLoading} error={catalogError} onOpen={openPreview} />

      <div className="nl-ribbon">
        <div className="nl-ribbon-track">
          {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1}>
            {RIBBON.map(item => <li key={item}>{item}</li>)}
          </ul>)}
        </div>
      </div>

      <section className="nl-story" id="story">
        <div className="nl-story-stage">
          <div className="nl-story-copy">
            <p className="nl-kicker">How it works</p>
            <Lines>{['One tap on WhatsApp.', 'A celebration opens.']}</Lines>
            <div className="nl-story-track">
              <ol className="nl-story-steps">
                {STORY.map((item, index) => <li key={item.title} data-active={step === index} data-done={step > index}>
                  <span className="nl-story-num">{index + 1}</span>
                  <span className="nl-story-text"><b>{item.title}</b><span>{item.text}</span></span>
                </li>)}
              </ol>
              <div className="nl-story-progress" aria-hidden="true"><i /></div>
            </div>
          </div>

          <div className="nl-turn" data-step={step} data-inview aria-hidden="true">
            <span className="nl-turn-plinth" />
            <span className="nl-turn-shadow" />
            <div className="nl-tablet">
              <div className="nl-tablet-body">
                <div className="nl-tablet-faces">
                  <div className="nl-tablet-screen"><TabletScreen step={step} /></div>
                  <div className="nl-tablet-screen nl-tablet-flip"><TabletBrowser /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="nl-inside" id="inside">
        <header className="nl-section-head nl-center">
          <p className="nl-kicker">What’s inside</p>
          <Lines>{['One link holds everything', 'your guests need to know.']}</Lines>
        </header>
        <div className="nl-bento">
          <article className="nl-tile nl-tile-functions" data-inview>
            <div className="nl-tile-copy">
              <h3>Every function, its own page</h3>
              <p>Haldi to reception, each with its own date, time and venue. Send us the list and we build it in.</p>
            </div>
            <ul className="nl-fn-list">
              {FUNCTIONS.map((item, index) => <li key={item.name} style={{ '--d': `${index * 0.18}s`, '--tone': item.tone } as CSSProperties}>
                <span className="nl-fn-dot" /><b>{item.name}</b><em>{item.when}</em><span className="nl-toggle" />
              </li>)}
            </ul>
          </article>
          <article className="nl-tile nl-tile-film" data-inview>
            <div className="nl-film-fan">
              <img src="/templates/bloom/assets/intro-video-2-poster.jpg" alt="" />
              <img src="/templates/royal-grace/opening-poster.webp" alt="" />
              <img src="/templates/secret-garden/assets/cover.jpg" alt="" />
            </div>
            <h3>Opening films</h3>
            <p>Doors, curtains and palaces that open as guests arrive.</p>
          </article>
          <article className="nl-tile nl-tile-change" data-inview>
            <h3>Changed plans? Same link.</h3>
            <div className="nl-change">
              <p><small>Sangeet venue</small><s>Rambagh Lawns</s><b>ITC Rajputana Ballroom</b></p>
              <p><small>Reception time</small><s>7:00 pm</s><b>8:00 pm</b></p>
            </div>
          </article>
          <article className="nl-tile nl-tile-link" data-inview>
            <h3>Your own address</h3>
            <div className="nl-address"><span>shaadiinvites.in/</span><b>aarav-weds-meera</b><i /></div>
          </article>
          <article className="nl-tile nl-tile-whatsapp" data-inview>
            <h3>Made for WhatsApp</h3>
            <div className="nl-wa-bubble">You are invited to celebrate Aarav &amp; Meera’s wedding. Tap to open your invitation.<small>9:41 ✓✓</small></div>
          </article>
          <article className="nl-tile nl-tile-song" data-inview>
            <div className="nl-vinyl"><span /></div>
            <div><h3>Your song</h3><p>It plays softly as the invitation opens.</p></div>
          </article>
          <article className="nl-tile nl-tile-rsvp" data-inview>
            <h3>RSVPs that count themselves</h3>
            <div className="nl-rsvp-bars">
              <p><span>Attending</span><i style={{ '--w': '78%' } as CSSProperties} /><b>142</b></p>
              <p><span>Maybe</span><i style={{ '--w': '14%' } as CSSProperties} /><b>18</b></p>
              <p><span>Can’t come</span><i style={{ '--w': '8%' } as CSSProperties} /><b>9</b></p>
            </div>
          </article>
        </div>
        <div className="nl-center nl-inside-cta" data-reveal>
          <button type="button" className="nl-btn" data-magnetic onClick={() => go('collection')}>See the designs</button>
        </div>
      </section>

      <section className="nl-compare">
        <div className="nl-compare-copy">
          <p className="nl-kicker">Why a link, not a PDF</p>
          <Lines>{['More than a picture', 'forwarded in the', 'family group.']}</Lines>
          <p data-reveal>An image gets lost in the chat. Your invitation on its own link carries the film, the music and every function, and it stays up to date.</p>
        </div>
        <div className="nl-compare-table" data-inview>
          <table>
            <thead><tr><th scope="col"><span className="nl-sr">Feature</span></th><th scope="col" className="nl-us">Shaadi Invites</th></tr></thead>
            <tbody>
              {COMPARE.map((row, index) => <tr key={row.label} style={{ '--d': `${index * 0.07}s` } as CSSProperties}>
                <th scope="row">{row.label}</th>
                {[row.us].map((value, column) => <td key={column} className={column === 0 ? 'nl-us' : ''}>
                  <span className={value ? 'nl-yes' : 'nl-no'} aria-label={value ? 'Yes' : 'No'}><Icon name={value ? 'check' : 'dash'} /></span>
                </td>)}
              </tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="nl-flow">
        <header className="nl-section-head nl-center">
          <p className="nl-kicker">How it reaches everyone</p>
          <Lines>{['Every function in.', 'One link out to every family.']}</Lines>
        </header>
        <div className="nl-flow-map" data-inview>
          <svg className="nl-flow-lines" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
            {FUNCTIONS.map((_, index) => {
              const y = 80 + index * 110
              const d = `M250 ${y} C 360 ${y}, 340 ${230 + index * 35}, 455 ${230 + index * 35}`
              return <g key={`in-${index}`}>
                <path d={d} pathLength={1} style={{ '--d': `${index * 0.12}s` } as CSSProperties} />
                <circle r="4"><animateMotion dur="2.8s" begin={`${index * 0.5}s`} repeatCount="indefinite" path={d} /></circle>
              </g>
            })}
            {GUESTS.map((_, index) => {
              const y = 110 + index * 128
              const d = `M745 ${250 + index * 33} C 860 ${250 + index * 33}, 840 ${y}, 950 ${y}`
              return <g key={`out-${index}`}>
                <path d={d} pathLength={1} style={{ '--d': `${0.7 + index * 0.12}s` } as CSSProperties} />
                <circle r="4"><animateMotion dur="2.8s" begin={`${1 + index * 0.5}s`} repeatCount="indefinite" path={d} /></circle>
              </g>
            })}
          </svg>
          <div className="nl-flow-col nl-flow-in">
            <span className="nl-flow-label">Your functions</span>
            {FUNCTIONS.map((item, index) => <div className="nl-flow-node" key={item.name}
              style={{ '--top': `${(80 + index * 110) / 6}%` } as CSSProperties}>
              <i style={{ background: item.tone }} /><b>{item.name}</b><small>{item.when}</small>
            </div>)}
          </div>
          <div className="nl-flow-hub">
            <span className="nl-paper-mono nl-flow-mono" aria-hidden="true">A<i />M</span>
            <span className="nl-flow-label">Your invitation</span>
            <strong>Aarav &amp; Meera</strong>
            <code>shaadiinvites.in/aarav-weds-meera</code>
            <ul>
              <li>5 functions</li><li>Opening film and song</li><li>Venue maps</li><li>RSVP</li>
            </ul>
          </div>
          <div className="nl-flow-col nl-flow-out">
            <span className="nl-flow-label">Your guests</span>
            {GUESTS.map((group, index) => <div className="nl-flow-node nl-flow-guest" key={group.name}
              style={{ '--top': `${(110 + index * 128) / 6}%` } as CSSProperties}>
              <span className="nl-avatars">{group.initials.map(letter => <i key={letter}>{letter}</i>)}</span>
              <div><b>{group.name}</b><small>{group.note}</small></div>
              <em>Sent</em>
            </div>)}
          </div>
        </div>
        <MobileFlow />
      </section>

      <section className="nl-studio" id="how">
        <figure className="nl-studio-photo" data-clip>
          <img src={`${ART}studio-seal.webp`} alt="Hands sealing an ivory envelope with a gold wax seal beside a tablet showing a wedding invitation" data-speed="0.08" />
        </figure>
        <div className="nl-studio-copy">
          <p className="nl-kicker">Made by people, not an app</p>
          <Lines>{['Our team makes it.', 'You approve it.']}</Lines>
          <p data-reveal>You choose the design. We place your names, your families, each function and venue, and the song you want guests to hear first, then send you a preview on WhatsApp.</p>
          <ol className="nl-steps">
            {STEPS.map((item, index) => <li key={item.title} data-reveal><span>{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}
          </ol>
          <a className="nl-btn" data-magnetic href={whatsapp()} target="_blank" rel="noreferrer"><Icon name="whatsapp" />Send your details</a>
        </div>
      </section>

      <section className="nl-faq" id="questions">
        <div className="nl-faq-head">
          <p className="nl-kicker">Questions</p>
          <Lines>{['Everything families', 'usually ask us.']}</Lines>
          <p className="nl-faq-more">Something else on your mind? <a href={whatsapp('Hi! I have a question about the invitations.')} target="_blank" rel="noreferrer">Ask us on WhatsApp</a></p>
        </div>
        <div className="nl-faq-list">
          {FAQS.map((item, index) => {
            const open = openFaq === index
            return <div className="nl-faq-item" key={item.q} data-open={open}>
              <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : index)}>
                <span className="nl-faq-q">{item.q}</span>
                <i aria-hidden="true" />
              </button>
              <div className="nl-faq-a"><div><p>{item.a}</p></div></div>
            </div>
          })}
        </div>
      </section>

      <section className="nl-closing">
        <div className="nl-closing-phones" aria-hidden="true">
          <Phone className="nl-closing-phone nl-closing-phone-a" poster="/templates/secret-garden/assets/cover.jpg" />
          <Phone className="nl-closing-phone nl-closing-phone-b" poster="/templates/royal-grace/opening-poster.webp" />
          <Phone className="nl-closing-phone nl-closing-phone-c" poster="/templates/bloom/assets/intro-video-2-poster.jpg" />
          <Phone className="nl-closing-phone nl-closing-phone-d" poster="/templates/majestic/assets/hero-poster-DkA1j00-.jpg" />
        </div>
        <div className="nl-closing-card" data-reveal>
          <p className="nl-kicker">With love, from our studio</p>
          <Lines>{['Your love story deserves', 'a beautiful beginning.']}</Lines>
          <p>Tell us your date and the design you love. We reply on WhatsApp with everything you need to begin.</p>
          {SHOW_PRICING && <div className="nl-offer-price">
            <span className="nl-offer-tag">Launch offer</span>
            <p><s>₹{OFFER.was}</s><b>₹{OFFER.now}</b></p>
            <small>Your complete website invitation, delivered the same day</small>
          </div>}
          <div className="nl-hero-actions">
            <a className="nl-btn" data-magnetic href={whatsapp()} target="_blank" rel="noreferrer"><Icon name="whatsapp" />Chat on WhatsApp</a>
            <button type="button" className="nl-btn nl-btn-ghost" onClick={() => go('collection')}>See the designs</button>
          </div>
        </div>
      </section>
    </main>

    <footer className="nl-footer">
      <div className="nl-footer-grid">
        <div className="nl-footer-brand">
          <span className="nl-brand" aria-label="Shaadi Invites"><Logo /></span>
          <p>Digital wedding invitations with opening films, music and every function, made in India for families everywhere.</p>
        </div>
        <nav aria-label="Explore">
          <h4>Explore</h4>
          <button type="button" onClick={() => go('collection')}>Designs</button>
          <button type="button" onClick={() => go('inside')}>What’s inside</button>
          <button type="button" onClick={() => go('how')}>How it works</button>
          <button type="button" onClick={() => go('questions')}>Questions</button>
        </nav>
        <nav aria-label="Your order">
          <h4>Your order</h4>
          <a href={whatsapp()} target="_blank" rel="noreferrer">Start your card</a>
          <a href="/privacy">Privacy</a>
        </nav>
        <div>
          <h4>Talk to us</h4>
          <a href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp +91 79759 48093</a>
        </div>
      </div>
      <div className="nl-footer-base">
        <span>© {new Date().getFullYear()} Shaadi Invites</span>
        <button type="button" onClick={() => lenis.current ? lenis.current.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <Icon name="up" /></button>
      </div>
    </footer>

    <a className="nl-wa-float" href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><Icon name="whatsapp" /><span>Ask us</span></a>

    {preview && fullPreview && <div className="nl-modal nl-modal-full" role="dialog" aria-modal="true" aria-label={`${preview.name} live preview`} data-lenis-prevent>
      {!previewLoaded && <img className="nl-modal-poster" src={preview.thumbnail_url} alt="" />}
      <iframe key={preview.id} src={previewSrc} title={`${preview.name}: interactive wedding invitation`} allow="autoplay; fullscreen" allowFullScreen
        style={{ opacity: previewLoaded ? 1 : 0 }} onLoad={() => setPreviewLoaded(true)} />
      <button type="button" className="nl-modal-close" aria-label="Close preview" onClick={() => setPreview(null)}><Icon name="close" /></button>
      <div className="nl-modal-full-bar">
        <a className="nl-btn" href={whatsapp(`Hi! I would like the ${preview.name} design for our wedding invitation.`)} target="_blank" rel="noreferrer"><Icon name="whatsapp" />Get this design</a>
      </div>
    </div>}
    {preview && !fullPreview && <div className="nl-modal" role="dialog" aria-modal="true" aria-label={`${preview.name} live preview`} data-lenis-prevent onClick={event => { if (event.target === event.currentTarget) setPreview(null) }}>
      <button type="button" className="nl-modal-close" aria-label="Close preview" onClick={() => setPreview(null)}><Icon name="close" /></button>
      <div className="nl-modal-phone">
        <div className="nl-modal-screen">
          {!previewLoaded && <img className="nl-modal-poster" src={preview.thumbnail_url} alt="" />}
          <InvitationPreviewFrame templateId={preview.id} key={preview.id} src={previewSrc} title={`${preview.name}: interactive wedding invitation`}
            allow="autoplay; fullscreen" allowFullScreen style={{ opacity: previewLoaded ? 1 : 0 }} onLoad={() => setPreviewLoaded(true)} />
        </div>
      </div>
      <div className="nl-modal-side">
        {preview.category && <p className="nl-kicker">{preview.category}</p>}
        <h3>{preview.name}</h3>
        <p>Tap through the live invitation. Our team personalises every detail for your wedding.</p>
        <a className="nl-btn" href={whatsapp(`Hi! I would like the ${preview.name} invitation.`)} target="_blank" rel="noreferrer">Choose this design</a>
      </div>
    </div>}
  </div>
}

import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode, RefObject } from 'react'
import type { InvitationData } from '../../invitations/model'
import { EditableText, InvitationLayoutProvider } from '../../invitations/components/EditableText'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import './Himalaya.css'

export const HIMALAYA_TEMPLATE = 20
const ART = '/templates/himalaya/'
const art = (file: string) => `${ART}${file}`

/* ------------------------------------------------------------------ data -- */

type Ceremony = {
  id: string
  title: string
  blurb: string
  date: string
  time: string
  venue: string
  dress: string
  swatches: string[]
  note?: string
}

const SAMPLE = {
  groom: 'Aarav',
  bride: 'Meera',
  groomParents: 'Son of Smt. Neha & Shri Rohit Sharma',
  brideParents: 'Daughter of Smt. Kavita & Shri Anil Kapoor',
  hosts: 'The Sharma & Kapoor families',
  city: 'Shimla',
  region: 'Himachal Pradesh',
  place: 'Wildflower Hall, Shimla',
  date: '2027-02-06',
  time: '10:30',
  offset: '+05:30',
  shlokaMeaning: 'With the blessings of Shri Ganesha',
  invitation: 'With the blessings of our elders, we invite you to the snow peaks of Shimla to celebrate our wedding.',
  hashtag: '#AaravWedsMeera',
  rsvpBy: '15 January 2027',
} as const

const SAMPLE_CEREMONIES: Ceremony[] = [
  { id: 'haldi', title: 'Haldi', blurb: 'Turmeric, sunshine and family.', date: '2027-02-05', time: '10:00', venue: 'The Orchard Lawn', dress: 'Marigold & ivory cottons', swatches: ['#e3b23c', '#fbf6ea', '#8fae9b'] },
  { id: 'mehendi', title: 'Mehendi', blurb: 'Henna by the fireside.', date: '2027-02-05', time: '15:00', venue: 'The Conservatory', dress: 'Sage & jade greens', swatches: ['#8fae9b', '#d9e4d6', '#f7f3ea'] },
  { id: 'sangeet', title: 'Sangeet', blurb: 'A night of songs under the deodars.', date: '2027-02-05', time: '19:30', venue: 'The Grand Hall', dress: 'Jewel tones & a warm shawl', swatches: ['#2f5d50', '#6b3b5e', '#c9a961'] },
  { id: 'vivah', title: 'Shubh Vivah', blurb: 'Seven steps in the morning light.', date: '2027-02-06', time: '10:30', venue: 'The Snow Terrace', dress: 'Ivory, jade & champagne gold', swatches: ['#f7f3ea', '#7f9f8c', '#c9a961'], note: 'The baraat arrives at 9:30 AM. Please be seated by 10:15 AM.' },
  { id: 'reception', title: 'Reception', blurb: 'Dinner, toasts and a warm shawl.', date: '2027-02-06', time: '19:30', venue: 'The Grand Hall', dress: 'Evening velvets in deep green', swatches: ['#1f3d33', '#f2ede1', '#b8955a'] },
]

const ESSENTIALS = [
  { icon: 'stay', title: 'Stay with us', text: 'Rooms are held at Wildflower Hall from 4 to 7 February. Share your plans in your reply.' },
  { icon: 'travel', title: 'Getting to Shimla', text: 'Chandigarh airport is three hours by road. Cars are arranged from the airport.' },
  { icon: 'weather', title: 'Snow in February', text: 'Crisp days near 8°C and cold nights. Do bring a warm shawl.' },
  { icon: 'gift', title: 'Your presence is our present', text: 'Your blessings are the only gift we ask for.' },
] as const

const STORY = [
  { when: 'Summer 2019', title: 'One thermos of chai', text: 'Two strangers on the trail to Kheerganga, a thermos of chai between them, and a sunrise neither wanted to leave.' },
  { when: 'Winter 2022', title: 'Nine o’clock calls', text: 'One in Delhi, one in Bengaluru, and a call every night at nine, whatever the day had been.' },
  { when: 'Diwali 2025', title: 'A yes in the snow', text: 'Back on the same pass, a ring tucked into a packet of biscuits, and a yes before the question was finished.' },
] as const

type View = {
  groom: string
  bride: string
  groomParents: string
  brideParents: string
  hosts: string
  city: string
  region: string
  place: string
  date: string
  time: string
  offset: string
  invitation: string
  shlokaMeaning: string
  hashtag: string
  rsvpBy: string
  ceremonies: Ceremony[]
}

/** Authored sample content, overlaid with whatever the order supplies. */
function toView(details?: InvitationData): View {
  const base: View = { ...SAMPLE, ceremonies: SAMPLE_CEREMONIES }
  if (!details) return base
  const order = (value: string | undefined, fallback: string) => (value && value.trim() ? value : fallback)
  const events = (details.events || []).filter(event => event.title)
  return {
    ...base,
    groom: order(details.groom, base.groom),
    bride: order(details.bride, base.bride),
    groomParents: order(details.groomFamily, base.groomParents),
    brideParents: order(details.brideFamily, base.brideParents),
    place: order(details.venue, base.place),
    date: order(details.date, base.date),
    time: order(details.time, base.time),
    offset: order(details.offset, base.offset),
    invitation: order(details.message, base.invitation),
    ceremonies: events.length
      ? events.map((event, index) => ({
          id: event.id || `e${index}`,
          title: event.title,
          blurb: event.note || '',
          date: event.date,
          time: event.time || '',
          venue: event.venue,
          dress: index === 0 ? details.dressCode || '' : '',
          swatches: SAMPLE_CEREMONIES[index % SAMPLE_CEREMONIES.length].swatches,
        }))
      : base.ceremonies,
  }
}

const DAY = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
const LONG = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const asUtc = (date: string) => new Date(`${date}T12:00:00Z`)
const dayText = (date: string) => (Number.isNaN(asUtc(date).getTime()) ? date : DAY.format(asUtc(date)))
const longText = (date: string) => (Number.isNaN(asUtc(date).getTime()) ? date : LONG.format(asUtc(date)))
function clock(time: string) {
  const [h, m] = time.split(':').map(Number)
  if (Number.isNaN(h)) return time
  return `${h % 12 || 12}:${String(m || 0).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

/* ---------------------------------------------------------------- motion -- */

/** Adds `is-in` to every `[data-rise]` once it scrolls into view. */
function useReveal(root: RefObject<HTMLElement | null>, content: unknown) {
  useEffect(() => {
    const element = root.current
    if (!element) return
    const nodes = Array.from(element.querySelectorAll<HTMLElement>('[data-rise]'))
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(node => node.classList.add('is-in'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-in')
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [root, content])
}

function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [])
  const left = Math.max(0, new Date(target).getTime() - now)
  if (Number.isNaN(left)) return null
  return {
    Days: Math.floor(left / 86_400_000),
    Hours: Math.floor(left / 3_600_000) % 24,
    Minutes: Math.floor(left / 60_000) % 60,
    Seconds: Math.floor(left / 1000) % 60,
  }
}

/* ------------------------------------------------------------------ text -- */

type TextTag = 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'div' | 'small'

function Text({ as = 'p', id, label, className, children }: {
  as?: TextTag
  id: string
  label?: string
  className?: string
  children: ReactNode
}) {
  return (
    <EditableText
      as={as}
      textId={`t${HIMALAYA_TEMPLATE}.${id}`}
      label={label || id.replaceAll('.', ' · ')}
      className={className}
    >
      {children}
    </EditableText>
  )
}

/** A thin gold rule with a lotus bud at its centre. */
function Rule({ className = '' }: { className?: string }) {
  return (
    <svg className={`hm-rule ${className}`} viewBox="0 0 220 24" aria-hidden="true">
      <path d="M0 12h86M134 12h86" />
      <path d="M110 3c4 4 7 7 7 11s-3 7-7 7-7-3-7-7 3-7 7-11z" />
      <path d="M96 14c4 0 9 2 14 7M124 14c-4 0-9 2-14 7" />
    </svg>
  )
}

function Corner({ className }: { className: string }) {
  return (
    <svg className={`hm-corner ${className}`} viewBox="0 0 80 80" aria-hidden="true">
      <path d="M1 79V16Q1 1 16 1H79" />
      <path d="M13 79V30Q13 13 30 13H79" opacity="0.55" />
      <path d="M20 20l6 6-6 6-6-6z" />
    </svg>
  )
}

const PETALS = [
  { left: '8%', delay: '0s', dur: '16s', size: 1 },
  { left: '19%', delay: '4s', dur: '19s', size: 0.7 },
  { left: '31%', delay: '9s', dur: '17s', size: 0.9 },
  { left: '46%', delay: '2s', dur: '21s', size: 0.6 },
  { left: '58%', delay: '7s', dur: '18s', size: 1 },
  { left: '70%', delay: '12s', dur: '20s', size: 0.8 },
  { left: '83%', delay: '5s', dur: '16s', size: 0.7 },
  { left: '92%', delay: '10s', dur: '22s', size: 0.9 },
]

function Icon({ name }: { name: (typeof ESSENTIALS)[number]['icon'] }) {
  const paths: Record<typeof name, ReactNode> = {
    stay: <><path d="M4 20V9l8-5 8 5v11" /><path d="M9 20v-6h6v6" /></>,
    travel: <><path d="M3 15l18-8-7 13-2-6z" /><path d="M12 14l-3 5" /></>,
    weather: <><path d="M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9" /><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5" /></>,
    gift: <><rect x="4" y="10" width="16" height="10" rx="1" /><path d="M3 7h18v3H3zM12 7v13" /><path d="M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0" /></>,
  }
  return <svg className="hm-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

/** Shri Ganesha, traced in light. A gold line drawing is revealed from the lotus
 * upward behind a travelling spark; the first ray then fills him with marble. */
/** Where the gate's niche sits on screen. The hero art is `object-fit: cover`, so
 * the niche's spot in the image is mapped through the same crop. Ganesha travels
 * here when the doors open and stays, seated on top of the gate. */
const SCENE = {
  tall: { w: 576, h: 1024, x: 0.5, y: 0.444, size: 0.115, focus: 0.55 },
  wide: { w: 1024, h: 576, x: 0.5, y: 0.373, size: 0.08, focus: 0.4 },
}
function useNiche() {
  const read = () => {
    const width = window.innerWidth
    const height = Math.max(window.innerHeight, 560)
    const scene = matchMedia('(orientation: landscape)').matches ? SCENE.wide : SCENE.tall
    const scale = Math.max(width / scene.w, height / scene.h)
    const drawnW = scene.w * scale
    const drawnH = scene.h * scale
    return {
      '--hm-nx': `${(width - drawnW) / 2 + scene.x * drawnW}px`,
      '--hm-ny': `${(height - drawnH) * scene.focus + scene.y * drawnH}px`,
      '--hm-nw': `${drawnW * scene.size}px`,
    } as CSSProperties
  }
  const [niche, setNiche] = useState<CSSProperties>(() => (typeof window === 'undefined' ? {} : read()))
  useEffect(() => {
    const update = () => setNiche(read())
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return niche
}

function Ganesha() {
  return (
    <div className="hm-ganesha" aria-hidden="true">
      <span className="hm-plate" />
      <div className="hm-g-layer hm-g-lines"><img src={art('ganesha-line.jpg')} alt="" /></div>
      <div className="hm-g-layer hm-g-marble"><img src={art('ganesha-marble.jpg')} alt="" /></div>
      <span className="hm-g-spark" />
    </div>
  )
}

/* ------------------------------------------------------------------ page -- */

type Phase = 'closed' | 'draw' | 'fill' | 'doors' | 'open'
/** How long each phase of the opening runs before the next begins. */
const PHASE_MS: Record<Exclude<Phase, 'closed' | 'open'>, number> = { draw: 2300, fill: 1300, doors: 2100 }
const NEXT: Record<Exclude<Phase, 'closed' | 'open'>, Phase> = { draw: 'fill', fill: 'doors', doors: 'open' }

export default function Himalaya({ details }: { details?: InvitationData }) {
  const view = useMemo(() => toView(details), [details])
  const page = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<Phase>(details ? 'open' : 'closed')
  const open = phase === 'open'
  const busy = phase === 'draw' || phase === 'fill' || phase === 'doors'
  const niche = useNiche()
  useReveal(page, view)

  // The cover locks scrolling until the lotus is touched.
  useEffect(() => {
    if (phase === 'open') return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = previous }
  }, [phase])

  useEffect(() => {
    if (phase === 'closed' || phase === 'open') return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setPhase(reduced ? 'open' : NEXT[phase]), reduced ? 0 : PHASE_MS[phase])
    return () => window.clearTimeout(timer)
  }, [phase])

  const target = `${view.date}T${view.time || '00:00'}:00${view.offset}`

  return (
    <InvitationLayoutProvider layout={details?.textOverrides}>
      <div ref={page} style={niche} className={`hm-page hm-${phase}${busy ? ' hm-opening' : ''}`}>
        {/* ---- cover: light draws Ganesha on two marble doors, then they open ---- */}
        {!open && (
          <div className="hm-cover" aria-hidden={busy}>
            {(['l', 'r'] as const).map(side => (
              <div key={side} className={`hm-door hm-door-${side}`}>
                <picture className="hm-door-art">
                  <source media="(orientation: landscape)" srcSet={art('doors-wide.jpg')} />
                  <img src={art('doors-tall.jpg')} alt="" />
                </picture>
              </div>
            ))}
            <span className="hm-ray" aria-hidden="true" />
            <div className="hm-cover-body">
              <p className="hm-eyebrow">{view.hosts} invite you</p>
              <button type="button" className="hm-lotus" onClick={() => setPhase('draw')} disabled={phase !== 'closed'} aria-label="Touch the lotus to open the invitation">
                <span className="hm-lotus-halo" />
                <img src={art('lotus.jpg')} alt="" />
              </button>
              <p className="hm-cover-hint">Touch the lotus</p>
            </div>
          </div>
        )}

        {/* Ganesha lives on the page, not the cover, so he can settle into the gate. */}
        <Ganesha />

        {/* ---- hero ---- */}
        <InvitationSection as="section" data-invite-section="opening" className="hm-hero">
          <picture>
            <source media="(orientation: landscape)" srcSet={art('scene-wide.jpg')} />
            <img className="hm-hero-art" src={art('scene-tall.jpg')} alt="A white marble temple gate with Shri Ganesha above snow peaks" fetchPriority="high" />
          </picture>
          <span className="hm-hero-glow" aria-hidden="true" />
          <div className="hm-petals" aria-hidden="true">
            {PETALS.map((petal, index) => (
              <i key={index} style={{ left: petal.left, animationDelay: petal.delay, animationDuration: petal.dur, '--s': petal.size } as CSSProperties} />
            ))}
          </div>
          <div className="hm-hero-top">
            <Text as="p" id="opening.shloka" label="Shloka · opening" className="hm-shloka">॥ श्री गणेशाय नमः ॥</Text>
            <Text as="p" id="opening.blessing" label="Blessing · opening" className="hm-blessing">{view.shlokaMeaning}</Text>
          </div>
        </InvitationSection>

        {/* ---- names ---- */}
        <InvitationSection as="section" data-invite-section="names" className="hm-names">
          <Corner className="hm-corner-tl" />
          <Corner className="hm-corner-tr" />
          <Corner className="hm-corner-bl" />
          <Corner className="hm-corner-br" />
          <Text as="p" id="names.hosts" label="Hosts · names" className="hm-kicker" >{view.hosts}</Text>
          <h1 className="hm-couple" data-rise>
            <Text as="span" id="names.groom" label="Groom · names" className="hm-name">{view.groom}</Text>
            <span className="hm-amp" aria-hidden="true">&amp;</span>
            <Text as="span" id="names.bride" label="Bride · names" className="hm-name">{view.bride}</Text>
          </h1>
          <Rule className="hm-rule-gold" />
          <Text as="p" id="names.invitation" label="Invitation · names" className="hm-invitation">{view.invitation}</Text>
          <div className="hm-parents" data-rise>
            <Text as="p" id="names.groomParents" label="Groom's parents · names">{view.groomParents}</Text>
            <Text as="p" id="names.brideParents" label="Bride's parents · names">{view.brideParents}</Text>
          </div>
          <div className="hm-when" data-rise>
            <Text as="p" id="names.date" label="Date · names" className="hm-when-date">{dayText(view.date)}</Text>
            <Text as="p" id="names.place" label="Place · names" className="hm-when-place">{view.place}</Text>
          </div>
        </InvitationSection>

        {/* ---- countdown ---- */}
        <InvitationSection as="section" data-invite-section="countdown" className="hm-countdown">
          <img className="hm-countdown-art" src={art('peaks-band.jpg')} alt="" aria-hidden="true" />
          <div className="hm-countdown-body">
            <Text as="h2" id="countdown.title" label="Title · countdown" className="hm-h2">Until we walk the seven steps</Text>
            <Clock target={target} />
          </div>
        </InvitationSection>

        {/* ---- ceremonies ---- */}
        <InvitationSection as="section" data-invite-section="ceremonies" className="hm-ceremonies">
          <div className="hm-ceremonies-head" data-rise>
            <Text as="p" id="ceremonies.kicker" label="Kicker · ceremonies" className="hm-kicker hm-kicker-light">Celebrations</Text>
            <Text as="h2" id="ceremonies.title" label="Title · ceremonies" className="hm-h2 hm-h2-light">Five moments in the mountains</Text>
          </div>
          <ol className="hm-timeline">
            {view.ceremonies.map((event, index) => (
              <li key={event.id} className="hm-event" data-rise style={{ '--i': index } as CSSProperties}>
                <span className="hm-event-dot" aria-hidden="true" />
                <div className="hm-event-card">
                  <Text as="p" id={`event-${event.id}.date`} label={`Date · ${event.title}`} className="hm-event-date">
                    {dayText(event.date)}{event.time ? ` · ${clock(event.time)}` : ''}
                  </Text>
                  <Text as="h3" id={`event-${event.id}.title`} label={`Title · ${event.title}`} className="hm-event-title">{event.title}</Text>
                  {event.blurb && <Text as="p" id={`event-${event.id}.blurb`} label={`Blurb · ${event.title}`} className="hm-event-blurb">{event.blurb}</Text>}
                  <Text as="p" id={`event-${event.id}.venue`} label={`Venue · ${event.title}`} className="hm-event-venue">{event.venue}</Text>
                  {event.dress && (
                    <div className="hm-dress">
                      <span className="hm-swatches" aria-hidden="true">
                        {event.swatches.map(color => <i key={color} style={{ background: color }} />)}
                      </span>
                      <Text as="small" id={`event-${event.id}.dress`} label={`Dress code · ${event.title}`}>{event.dress}</Text>
                    </div>
                  )}
                  {event.note && <Text as="p" id={`event-${event.id}.note`} label={`Note · ${event.title}`} className="hm-event-note">{event.note}</Text>}
                </div>
              </li>
            ))}
          </ol>
        </InvitationSection>

        {/* ---- story ---- */}
        <InvitationSection as="section" data-invite-section="story" className="hm-story">
          <div className="hm-story-head" data-rise>
            <Text as="p" id="story.kicker" label="Kicker · story" className="hm-kicker">Our story</Text>
            <Text as="h2" id="story.title" label="Title · story" className="hm-h2">How the mountains found us</Text>
          </div>
          <div className="hm-story-list">
            {STORY.map((item, index) => (
              <article key={item.when} className="hm-story-item" data-rise style={{ '--i': index } as CSSProperties}>
                <Text as="p" id={`story-${index + 1}.when`} label={`When · story ${index + 1}`} className="hm-story-when">{item.when}</Text>
                <Text as="h3" id={`story-${index + 1}.title`} label={`Title · story ${index + 1}`} className="hm-story-title">{item.title}</Text>
                <Text as="p" id={`story-${index + 1}.text`} label={`Text · story ${index + 1}`} className="hm-story-text">{item.text}</Text>
              </article>
            ))}
          </div>
        </InvitationSection>

        {/* ---- essentials ---- */}
        <InvitationSection as="section" data-invite-section="essentials" className="hm-essentials">
          <Text as="h2" id="essentials.title" label="Title · essentials" className="hm-h2" >Good to know</Text>
          <div className="hm-essentials-grid">
            {ESSENTIALS.map((item, index) => (
              <article key={item.icon} className="hm-essential" data-rise style={{ '--i': index } as CSSProperties}>
                <Icon name={item.icon} />
                <Text as="h3" id={`essentials-${item.icon}.title`} label={`Title · ${item.icon}`} className="hm-essential-title">{item.title}</Text>
                <Text as="p" id={`essentials-${item.icon}.text`} label={`Text · ${item.icon}`} className="hm-essential-text">{item.text}</Text>
              </article>
            ))}
          </div>
        </InvitationSection>

        {/* ---- reply ---- */}
        <InvitationSection as="section" data-invite-section="reply" className="hm-reply">
          <div id="rsvp" className="hm-reply-card" data-rise>
            <Text as="p" id="reply.kicker" label="Kicker · reply" className="hm-kicker">Kindly reply by {view.rsvpBy}</Text>
            <Text as="h2" id="reply.title" label="Title · reply" className="hm-h2">Will you join us?</Text>
            <ReplyForm />
          </div>
        </InvitationSection>

        {/* ---- footer ---- */}
        <InvitationSection as="footer" data-invite-section="closing" className="hm-closing">
          <img className="hm-closing-art" src={art('peaks-band.jpg')} alt="" aria-hidden="true" />
          <div className="hm-closing-body" data-rise>
            <Rule className="hm-rule-gold" />
            <Text as="p" id="closing.thanks" label="Thanks · closing" className="hm-closing-line">
              We cannot wait to celebrate with you in the hills.
            </Text>
            <Text as="p" id="closing.names" label="Names · closing" className="hm-closing-names">{view.groom} &amp; {view.bride}</Text>
            <Text as="p" id="closing.hashtag" label="Hashtag · closing" className="hm-closing-tag">{view.hashtag}</Text>
            <p className="hm-closing-date">{longText(view.date)} · {view.city}, {view.region}</p>
          </div>
        </InvitationSection>
      </div>
    </InvitationLayoutProvider>
  )
}

/** Ticks on its own so the rest of the page is not re-rendered every second. */
function Clock({ target }: { target: string }) {
  const countdown = useCountdown(target)
  if (!countdown) return null
  return (
    <div className="hm-clock" role="timer" aria-label="Time remaining until the wedding" data-rise>
      {Object.entries(countdown).map(([unit, value]) => (
        <div key={unit} className="hm-clock-cell">
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  )
}

/** Design-only reply form: it validates and thanks the guest but does not
 * store anything. Wire it to `saveOrderRsvp` when the template is registered. */
function ReplyForm() {
  const [attend, setAttend] = useState<'yes' | 'no'>('yes')
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }
  if (sent) {
    return (
      <p className="hm-reply-thanks" role="status">
        {attend === 'yes' ? 'Thank you. We will save you a seat and a warm shawl.' : 'Thank you for letting us know. You will be in our thoughts.'}
      </p>
    )
  }
  return (
    <form className="hm-form" onSubmit={submit}>
      <label className="hm-field">
        <span>Your name</span>
        <input name="name" required maxLength={80} autoComplete="name" />
      </label>
      <fieldset className="hm-attend">
        <legend>Will you attend?</legend>
        <label className={attend === 'yes' ? 'is-on' : ''}>
          <input type="radio" name="attend" checked={attend === 'yes'} onChange={() => setAttend('yes')} />
          Joyfully accepts
        </label>
        <label className={attend === 'no' ? 'is-on' : ''}>
          <input type="radio" name="attend" checked={attend === 'no'} onChange={() => setAttend('no')} />
          Regretfully declines
        </label>
      </fieldset>
      {attend === 'yes' && (
        <label className="hm-field">
          <span>Number in your party</span>
          <input name="party" type="number" min={1} max={20} defaultValue={1} inputMode="numeric" />
        </label>
      )}
      <label className="hm-field">
        <span>A message for the couple</span>
        <textarea name="message" rows={3} maxLength={500} />
      </label>
      <button type="submit" className="hm-send">Send reply</button>
    </form>
  )
}

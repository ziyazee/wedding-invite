import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import { EditableText, InvitationLayoutProvider } from '../../invitations/components/EditableText'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import DarwazaRsvp from './DarwazaRsvp'
import { ART, DARWAZA_TEMPLATE, darwazaEvents, digits, dotDate, eventEpoch, joinLines, longDate } from './darwazaData'
import type { DwEvent } from './darwazaData'
import './Darwaza.css'

const art = (file: string) => `${ART}${file}`
const id = (field: string) => `t${DARWAZA_TEMPLATE}.${field}`

const BISMILLAH = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'
const VERSE = 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ'
const VERSE_EN = '“And among His signs is this, that He created for you mates from among yourselves, that you may dwell in tranquillity with them, and He has put love and mercy between your hearts. Verily in that are signs for those who reflect.”'
const DUA = 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ'
const DUA_EN = '“May Allah bless you both, and shower His blessings upon you, and unite you in goodness.”'
const INVITE_DEFAULT = 'With the blessings of Almighty Allah, and with hearts full of gratitude, we cordially invite you to grace the auspicious occasion of the Nikah of'

type Tag = 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'div'

/** Editable text node with the template's id prefix. */
function T({ as = 'p', field, label, className, style, children, ...rest }: {
  as?: Tag; field: string; label: string; className?: string; style?: CSSProperties; children?: ReactNode
  dir?: 'rtl'; lang?: string
}) {
  return (
    <EditableText as={as} textId={id(field)} label={label} className={className} style={style} {...rest}>
      {children}
    </EditableText>
  )
}

/* ---------------------------------------------------------------- ambience -- */

function Lantern({ className = '', width = 56, duration = 7, delay = 0, chain = 70 }: {
  className?: string; width?: number; duration?: number; delay?: number; chain?: number
}) {
  return (
    <div className={`dw-lantern ${className}`} style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }} aria-hidden="true">
      <span className="dw-chain" style={{ height: chain }} />
      <div className="dw-lantern-body">
        <img src={art('lantern.webp')} alt="" loading="lazy" width={576} height={1152} style={{ width, height: 'auto' }} />
        <span className="dw-lantern-glow" style={{ width: width * 2.6, height: width * 2.6, animationDuration: `${duration * 0.7}s` }} />
      </div>
    </div>
  )
}

function Burner({ className = '', width = 62, delay = 0 }: { className?: string; width?: number; delay?: number }) {
  return (
    <div className={`dw-burner ${className}`} aria-hidden="true">
      <div className="dw-burner-in" style={{ animationDelay: `${delay}s` }}>
        <div className="dw-smoke" style={{ width: width * 1.4, height: width * 1.9 }}>
          {[0, 1.4, 2.9, 4.3].map((wait, index) => (
            <span key={wait} style={{
              left: `${28 + index * 12}%`, width: 7 + index * 3, height: width * (0.9 + index * 0.14),
              animationDuration: `${6.5 + index * 0.9}s`, animationDelay: `${wait + delay}s`,
            }} />
          ))}
        </div>
        <img src={art('oud-burner.webp')} alt="" loading="lazy" width={816} height={816} style={{ width, height: 'auto' }} />
      </div>
    </div>
  )
}

/** Hanging lanterns and smoking oud burners framing a section. */
function Ambience({ seed = 0 }: { seed?: number }) {
  return (
    <>
      <Lantern className="dw-l-a" width={40} duration={7.2 + seed * 0.3} chain={44} />
      <Lantern className="dw-l-b" width={40} duration={8.4 + seed * 0.25} delay={0.5} chain={44} />
      <Lantern className="dw-l-c" width={54} duration={8.9 + seed * 0.2} delay={0.9} chain={90} />
      <Lantern className="dw-l-d" width={54} duration={7.6 + seed * 0.35} delay={1.4} chain={90} />
      <Burner className="dw-b-a" width={50} delay={seed * 0.4} />
      <Burner className="dw-b-b" width={50} delay={1.3 + seed * 0.3} />
    </>
  )
}

const wave = (seed: number) => (x: number) => (Math.sin(seed * x) + 1) / 2
const GLITTER = Array.from({ length: 70 }, (_, index) => {
  const n = wave(index + 1)
  return { left: n(12.9898) * 100, top: n(78.233) * 100, size: 1.1 + n(43.123) * 3.2, dur: 2.6 + n(21.7) * 9, delay: n(9.13) * 11, gold: n(3.77) > 0.4 }
})
const DRIFTERS = Array.from({ length: 22 }, (_, index) => {
  const n = wave(index + 3)
  return { left: n(33.71) * 100, size: 1.4 + n(17.31) * 3, dur: 10 + n(7.91) * 16, delay: n(5.23) * 20, gold: n(2.11) > 0.35, drift: (n(11.7) - 0.5) * 40 }
})

function Sparkles() {
  return (
    <div className="dw-sparkles" aria-hidden="true">
      {GLITTER.map((dot, index) => (
        <span key={index} className={`dw-dot ${dot.gold ? 'is-gold' : ''}`}
          style={{ left: `${dot.left}%`, top: `${dot.top}%`, width: dot.size, height: dot.size }} />
      ))}
      {DRIFTERS.map((dot, index) => (
        <span key={`d${index}`} className={`dw-drifter ${dot.gold ? 'is-gold' : ''}`}
          style={{
            left: `${dot.left}%`, width: dot.size, height: dot.size,
            animationDuration: `${dot.dur}s`, animationDelay: `${dot.delay}s`, '--drift': `${dot.drift}px`,
          } as CSSProperties} />
      ))}
    </div>
  )
}

/* ----------------------------------------------------------------- pieces -- */

function CornerDefs() {
  return (
    <svg width="0" height="0" className="dw-defs" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="dw-cg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--dw-gold-deep)" />
          <stop offset="45%" stopColor="var(--dw-gold-pale)" />
          <stop offset="100%" stopColor="var(--dw-gold)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`dw-corner ${className}`} fill="none">
      <g stroke="url(#dw-cg)" strokeWidth="2.2" strokeLinecap="round">
        <path d="M2 46 V22 Q2 2 22 2 H46" />
        <path d="M10 54 V26 Q10 10 26 10 H54" strokeWidth="1.2" />
        <path d="M18 62 V30 Q18 18 30 18 H62" strokeWidth="0.9" opacity="0.75" />
        <path d="M30 18 q18 4 22 22 t20 20" strokeWidth="1" opacity="0.9" />
        <path d="M52 40 q-12 -2 -14 -14" strokeWidth="0.9" opacity="0.8" />
      </g>
      <g fill="var(--dw-gold-pale)">
        <circle cx="30" cy="18" r="2.6" />
        <circle cx="18" cy="30" r="2.6" />
        <circle cx="72" cy="60" r="2" />
      </g>
    </svg>
  )
}

function Rule({ mark = '❁' }: { mark?: string }) {
  return <div className="dw-rule" aria-hidden="true"><span /><b>{mark}</b><span /></div>
}

/** Gold-framed plaque every section sits in. */
function Shell({ children, tall = false }: { children: ReactNode; tall?: boolean }) {
  return (
    <Reveal>
      <div className={`dw-shell ${tall ? 'dw-tall' : ''}`}>
        <span className="dw-inner" aria-hidden="true" />
        <span className="dw-hair" aria-hidden="true" />
        <Corner className="dw-c-tl" />
        <Corner className="dw-c-tr" />
        <Corner className="dw-c-br" />
        <Corner className="dw-c-bl" />
        <div className="dw-shell-body">{children}</div>
      </div>
    </Reveal>
  )
}

/** Fades the plaque up once it scrolls into view. */
function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced || typeof IntersectionObserver === 'undefined') { setShown(true); return }
    const observer = new IntersectionObserver(entries => {
      if (entries[0]?.isIntersecting) { setShown(true); observer.disconnect() }
    }, { threshold: 0.18 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={`dw-reveal ${shown ? 'dw-in' : ''}`}>{children}</div>
}

function Section({ name, seed, children }: { name: string; seed: number; children: ReactNode }) {
  return (
    <InvitationSection as="section" data-invite-section={name} className="dw-section">
      <Ambience seed={seed} />
      {children}
    </InvitationSection>
  )
}

function Countdown({ target }: { target: number }) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const left = Number.isFinite(target) ? Math.max(0, Math.floor((target - now) / 1000)) : 0
  const parts: [number, string][] = [
    [Math.floor(left / 86400), 'Days'],
    [Math.floor(left / 3600) % 24, 'Hours'],
    [Math.floor(left / 60) % 60, 'Min'],
    [left % 60, 'Sec'],
  ]
  return (
    <div className="dw-count">
      {parts.map(([value, label]) => (
        <div key={label} className="dw-count-cell">
          <div className="dw-count-num">{String(value).padStart(2, '0')}</div>
          <div className="dw-count-label">{label}</div>
        </div>
      ))}
    </div>
  )
}

function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.55 3.75 1.5 5.28L2 22l5.03-1.64a9.83 9.83 0 0 0 5.01 1.36c5.44 0 9.84-4.4 9.84-9.84C21.88 6.4 17.48 2 12.04 2Zm0 17.9c-1.6 0-3.09-.47-4.34-1.28l-.31-.2-3.02.99.98-2.94-.2-.32a7.99 7.99 0 0 1-1.24-4.31c0-4.44 3.62-8.06 8.13-8.06 4.44 0 8.06 3.62 8.06 8.06 0 4.51-3.62 8.06-8.06 8.06Zm4.44-5.99c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.44-1.35-1.68-.14-.24-.02-.38.1-.5.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.63.3-.22.24-.83.81-.83 1.98s.85 2.3.97 2.46c.12.16 1.67 2.62 4.06 3.58 2 .8 2.4.64 2.83.6.43-.04 1.4-.57 1.6-1.13.2-.55.2-1.03.14-1.13-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
    </svg>
  )
}

/** Plays the order's chosen track from the door tap (a user gesture). The mute
 * control stays hidden until playback has actually begun. */
function useMusic(src: string | undefined, startOnFirstGesture: boolean) {
  const audio = useRef<HTMLAudioElement>(null)
  const [muted, setMuted] = useState<boolean | null>(null)
  const started = useRef(false)

  const start = useCallback(() => {
    const element = audio.current
    if (!element || !src || started.current) return
    started.current = true
    element.muted = false
    element.play().then(() => setMuted(false)).catch(() => { started.current = false })
  }, [src])

  const toggle = useCallback(() => {
    const element = audio.current
    if (!element) return
    element.muted = !element.muted
    setMuted(element.muted)
    if (!element.muted && element.paused) element.play().catch(() => {})
  }, [])

  useEffect(() => {
    const element = audio.current
    if (!element) return
    const onVisibility = () => {
      if (!started.current) return
      if (document.hidden) element.pause()
      else if (!element.muted) element.play().catch(() => {})
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => { document.removeEventListener('visibilitychange', onVisibility); element.pause() }
  }, [])

  useEffect(() => { started.current = false; setMuted(null) }, [src])

  // With the doors skipped there is no tap to hang playback off, so the first
  // gesture anywhere starts it instead.
  useEffect(() => {
    if (!startOnFirstGesture || !src) return
    const events: (keyof WindowEventMap)[] = ['click', 'touchend', 'keydown']
    const onGesture = () => start()
    events.forEach(name => window.addEventListener(name, onGesture, { once: true, capture: true }))
    return () => events.forEach(name => window.removeEventListener(name, onGesture, true))
  }, [startOnFirstGesture, src, start])

  return { audio, muted, start, toggle }
}

/** The opening: two palace doors that swing apart on tap. */
function Doors({ onTap, onDone }: { onTap: () => void; onDone: () => void }) {
  const [swinging, setSwinging] = useState(false)
  const timer = useRef<number>(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  function open() {
    if (swinging) return
    onTap()
    setSwinging(true)
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(onDone, reduced ? 0 : 2600)
  }
  return (
    <div className={`dw-doors ${swinging ? 'is-open' : ''}`}>
      <div className="dw-lattice" />
      <div className="dw-doors-glow" />
      <button type="button" className="dw-doors-tap" onClick={open} aria-label="Tap to open the invitation">
        <span>Tap the door to open</span>
      </button>
      <div className="dw-leaves">
        <div className="dw-leaf dw-leaf-l"><img src={art('door-left.webp')} alt="Ornate golden palace door" width={512} height={1536} /></div>
        <div className="dw-leaf dw-leaf-r"><img src={art('door-right.webp')} alt="" width={512} height={1536} /></div>
      </div>
      <Lantern className="dw-door-l-a" width={56} duration={7} chain={70} />
      <Lantern className="dw-door-l-b" width={56} duration={8.4} delay={0.8} chain={70} />
      <Burner className="dw-door-b-a" width={62} />
      <Burner className="dw-door-b-b" width={62} delay={1.2} />
    </div>
  )
}

function EventCard({ event, index }: { event: DwEvent; index: number }) {
  const key = `event-${event.key}`
  const place = [event.venue, event.address].filter(Boolean)
  return (
    <Section name={key} seed={2 + index}>
      <Shell tall>
        <T field={`${key}.eyebrow`} label={`${event.title} · eyebrow`} className="dw-eyebrow">The Ceremony</T>
        <T as="h2" field={`${key}.title`} label={`${event.title} · title`} className="dw-h2">{event.title.toUpperCase()}</T>
        <Rule />
        {event.date && (<>
          <T field={`${key}.date-label`} label={`${event.title} · date label`} className="dw-tag">Date</T>
          <T field={`${key}.date`} label={`${event.title} · date`} className="dw-val">{longDate(event.date)}</T>
        </>)}
        {event.timeText && (<>
          <T field={`${key}.time-label`} label={`${event.title} · time label`} className="dw-tag">Time</T>
          <T field={`${key}.time`} label={`${event.title} · time`} className="dw-val dw-val-lg">{event.timeText}</T>
        </>)}
        {place.length > 0 && (<>
          <T field={`${key}.venue-label`} label={`${event.title} · venue label`} className="dw-tag">Venue</T>
          <T field={`${key}.venue`} label={`${event.title} · venue`} className="dw-val">{event.venue || event.address}</T>
          {event.venue && event.address && (
            <T field={`${key}.address`} label={`${event.title} · address`} className="dw-sub">{event.address}</T>
          )}
        </>)}
        {event.note && (<>
          <Rule />
          <T field={`${key}.note`} label={`${event.title} · note`} className="dw-val dw-note-line">{event.note}</T>
        </>)}
        {event.map && (
          <a className="dw-btn" href={event.map} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        )}
      </Shell>
    </Section>
  )
}

/* ------------------------------------------------------------------- page -- */

export default function Darwaza({ details, rsvpTarget, coverOpen = false }: {
  details?: InvitationData
  rsvpTarget?: RsvpTarget
  coverOpen?: boolean
}) {
  const data = details ?? SAMPLE
  const events = useMemo(() => darwazaEvents(data), [data])
  const [open, setOpen] = useState(coverOpen)
  const music = useMusic(data.music || undefined, coverOpen)

  // The doors cover the page; keep it from scrolling underneath them.
  useEffect(() => {
    if (open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [open])

  const brideFirst = !!data.brideFirst
  const first = brideFirst ? data.bride : data.groom
  const second = brideFirst ? data.groom : data.bride
  const firstFamily = joinLines(brideFirst ? data.brideFamily : data.groomFamily)
  const secondFamily = joinLines(brideFirst ? data.groomFamily : data.brideFamily)
  const firstRole = brideFirst ? 'Daughter of' : 'Son of'
  const secondRole = brideFirst ? 'Son of' : 'Daughter of'

  const lead = events.find(event => event.date) ?? events[0]
  const target = eventEpoch(lead?.date, lead?.time, data.offset)
  const phone = digits(data.companyPhone)
  const hasPhone = phone.replace(/\D/g, '').length >= 7

  return (
    <InvitationLayoutProvider layout={data.textOverrides}>
      <main className="darwaza">
        <CornerDefs />
        <div className="dw-bg" aria-hidden="true" style={{ backgroundImage: `url(${art('mahal-bg.webp')})` }} />
        <div className="dw-bg-pattern" aria-hidden="true" style={{ backgroundImage: `url(${art('scroll-pattern.webp')})` }} />
        <div className="dw-bg-vignette" aria-hidden="true" />
        <Sparkles />

        {data.music && (
          <audio ref={music.audio} src={data.music} loop preload="auto" playsInline className="dw-audio" aria-hidden="true" />
        )}
        {music.muted !== null && (
          <button type="button" className="dw-mute" aria-pressed={music.muted} aria-label={music.muted ? 'Unmute the music' : 'Mute the music'} onClick={music.toggle}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <circle cx="20" cy="20" r="19.5" />
              <path d="M11.5 17h3.5l4.5-4v14l-4.5-4h-3.5z" />
              <path d={music.muted ? 'M23.5 17.5l5 5m0-5l-5 5' : 'M23 16.5a4.5 4.5 0 0 1 0 7M25.8 14a8 8 0 0 1 0 12'} />
            </svg>
          </button>
        )}

        {!open && <Doors onTap={music.start} onDone={() => setOpen(true)} />}

        {/* Cover */}
        <Section name="cover" seed={0}>
          <Shell tall>
            <T as="p" field="cover.bismillah" label="Cover · bismillah" className="dw-arabic dw-arabic-xl" dir="rtl" lang="ar">{BISMILLAH}</T>
            <T field="cover.intro" label="Cover · intro" className="dw-eyebrow">With Hearts Full of Happiness</T>
            <T as="h1" field="cover.title" label="Cover · title" className="dw-script">We’re Getting<br />Married</T>
            <Rule />
            <T field="cover.first" label="Cover · first name" className="dw-name">{first}</T>
            <p className="dw-amp" aria-hidden="true">&amp;</p>
            <T field="cover.second" label="Cover · second name" className="dw-name">{second}</T>
            <T field="cover.date" label="Cover · date" className="dw-date">{dotDate(lead?.date || data.date)}</T>
          </Shell>
          <T field="cover.hint" label="Cover · hint" className="dw-hint">Scroll down for the invitation</T>
        </Section>

        {/* Invitation wording */}
        <Section name="invitation" seed={1}>
          <Shell tall>
            <T as="p" field="invitation.bismillah" label="Invitation · bismillah" className="dw-arabic dw-arabic-xl" dir="rtl" lang="ar">{BISMILLAH}</T>
            <T field="invitation.translation" label="Invitation · translation" className="dw-eyebrow dw-eyebrow-narrow">In the name of Allah, the Most Gracious, the Most Merciful</T>
            <Rule />
            <T field="invitation.message" label="Invitation · message" className="dw-body">{data.message || INVITE_DEFAULT}</T>
            <T field="invitation.first" label="Invitation · first name" className="dw-name dw-name-lg">{first}</T>
            {firstFamily && <T field="invitation.first-family" label="Invitation · first family" className="dw-lineage">{`${firstRole} ${firstFamily}`}</T>}
            <p className="dw-with">with</p>
            <T field="invitation.second" label="Invitation · second name" className="dw-name dw-name-lg">{second}</T>
            {secondFamily && <T field="invitation.second-family" label="Invitation · second family" className="dw-lineage">{`${secondRole} ${secondFamily}`}</T>}
            <T field="invitation.insha" label="Invitation · insha allah" className="dw-insha">INSHA ALLAH</T>
            {lead?.date && <T field="invitation.date" label="Invitation · date" className="dw-val dw-val-gold">{longDate(lead.date)}</T>}
          </Shell>
        </Section>

        {/* Ceremonies */}
        {events.map((event, index) => <EventCard key={event.key} event={event} index={index} />)}

        {/* Countdown */}
        <Section name="countdown" seed={3}>
          <Shell>
            <T as="p" field="countdown.arabic" label="Countdown · arabic" className="dw-arabic" dir="rtl" lang="ar">إِنْ شَاءَ اللَّه</T>
            <T field="countdown.label" label="Countdown · label" className="dw-eyebrow">Insha'Allah — Counting the Days</T>
            <Countdown target={target} />
            <Rule />
          </Shell>
        </Section>

        {/* Verse */}
        <Section name="verse" seed={4}>
          <Shell>
            <T field="verse.reference" label="Verse · reference" className="dw-eyebrow">Surah Ar-Rum · 30 : 21</T>
            <Rule />
            <T as="p" field="verse.arabic" label="Verse · arabic" className="dw-arabic dw-arabic-verse" dir="rtl" lang="ar">{VERSE}</T>
            <T field="verse.translation" label="Verse · translation" className="dw-body">{VERSE_EN}</T>
          </Shell>
        </Section>

        {/* Dua + closing */}
        <Section name="closing" seed={5}>
          <Shell>
            <Rule mark="✵" />
            <T as="p" field="closing.arabic" label="Closing · dua" className="dw-arabic dw-arabic-verse" dir="rtl" lang="ar">{DUA}</T>
            <T field="closing.translation" label="Closing · translation" className="dw-body dw-body-cream">{DUA_EN}</T>
            {data.dressCode && <T field="closing.dress" label="Closing · dress code" className="dw-lineage dw-gap">{`Dress code: ${data.dressCode}`}</T>}
            {data.giftNote && <T field="closing.gift" label="Closing · gift note" className="dw-lineage">{data.giftNote}</T>}
            <div className="dw-sign">
              <T field="closing.first" label="Closing · first name" className="dw-sign-name">{first}</T>
              <p className="dw-sign-amp" aria-hidden="true">&amp;</p>
              <T field="closing.second" label="Closing · second name" className="dw-sign-name">{second}</T>
            </div>
          </Shell>
        </Section>

        {/* Contact (the ordering company's line, when it has one) */}
        {hasPhone && (
          <Section name="contact" seed={6}>
            <Shell>
              <T field="contact.eyebrow" label="Contact · eyebrow" className="dw-eyebrow">For Any Assistance</T>
              <T as="h2" field="contact.title" label="Contact · title" className="dw-h2 dw-h2-md">CONTACTS</T>
              <div className="dw-contacts">
                <div className="dw-contact">
                  <div className="dw-contact-text">
                    <p className="dw-contact-name">{data.companyName || 'Contact'}</p>
                    <p className="dw-contact-phone">{data.companyPhone}</p>
                  </div>
                  <div className="dw-contact-actions">
                    <a href={`tel:${phone}`} aria-label={`Call ${data.companyName || 'us'}`}><PhoneIcon /></a>
                    <a href={`https://wa.me/${phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${data.companyName || 'us'}`}><WhatsApp /></a>
                  </div>
                </div>
              </div>
            </Shell>
          </Section>
        )}

        {/* Reply */}
        <DarwazaRsvp target={rsvpTarget} shell={children => <Shell>{children}</Shell>} />

        {/* Sign-off */}
        <Section name="signoff" seed={7}>
          <Shell>
            <Rule />
            <T field="signoff.title" label="Sign-off · title" className="dw-val dw-val-gold dw-await">Awaiting Your Presence</T>
            <div className="dw-sign">
              <T field="signoff.first" label="Sign-off · first name" className="dw-sign-name">{first}</T>
              <p className="dw-sign-amp" aria-hidden="true">&amp;</p>
              <T field="signoff.second" label="Sign-off · second name" className="dw-sign-name">{second}</T>
            </div>
          </Shell>
        </Section>
      </main>
    </InvitationLayoutProvider>
  )
}

/** Authored sample, shown by the `/darwaza` route when no order is supplied. */
const SAMPLE: InvitationData = {
  template: DARWAZA_TEMPLATE,
  groom: 'Sheikh Mohammed Shariq',
  bride: 'Ifra Ayesha',
  date: '2026-12-27',
  time: '11:30',
  timeText: '',
  offset: '+05:30',
  venue: 'Royal Palace, Ganjimutt',
  address: 'Mangalore',
  map: '',
  message: '',
  groomFamily: 'Mr Sheikh Abdul Samad\nMrs Khurshid Abdul Samad',
  brideFamily: 'Mr Khan Mohammed Siraj',
  dressCode: '',
  giftNote: '',
  music: '',
  gallery: '',
  events: [
    { id: 'nikah', title: 'Nikah', date: '2026-12-27', time: '11:30', venue: 'Royal Palace, Ganjimutt', address: 'Mangalore', map: '', note: 'Followed by Reception' },
  ],
}

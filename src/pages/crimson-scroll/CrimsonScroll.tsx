import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import type { InvitationData } from '../../invitations/model'
import DesignedByFooter from '../../invitations/components/DesignedByFooter'
import type { RsvpTarget } from '../../invitations/rsvp'
import { InvitationLayoutProvider } from '../../invitations/components/EditableText'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import Card, { Backdrop, T, sizeClass } from './CrimsonCard'
import { Confetti, Lantern, Petals, Seal, Sparkles, TapSparkles, reducedMotion, useInView, useMusic, useRevealOnce } from './CrimsonParts'
import CrimsonRsvp from './CrimsonRsvp'
import CrimsonScratch from './CrimsonScratch'
import {
  CRIMSON_TEMPLATE, crimsonEvents, directionsUrl, dotDate, embedUrl, eventEpoch, googleCalendarUrl,
  hasPlace, heroDate, icsDataUrl, isApple, joinLines, longDate, scratchLines,
} from './crimsonData'
import type { CsEvent } from './crimsonData'
import './CrimsonScroll.css'

const BISMILLAH = 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
const AYAH = 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً'
const AYAH_EN = 'And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.'
const DUA = 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ'
const DUA_EN = '“May Allah bless you both, shower His blessings upon you, and unite you in goodness.”'
const NOTE = 'With hearts full of love and joy, we invite you to share in the celebration of our marriage and the beginning of our forever.'
const LANTERNS: { left: string; scale: number; chain: string; sway: string; drop: string }[] = [
  { left: '7%', scale: 1, chain: '10vh', sway: '5.6s', drop: '0.3s' },
  { left: '19%', scale: 0.7, chain: '3vh', sway: '4.4s', drop: '0.6s' },
  { left: '81%', scale: 0.7, chain: '5vh', sway: '4.9s', drop: '0.5s' },
  { left: '93%', scale: 1, chain: '13vh', sway: '6.2s', drop: '0.2s' },
]

const burst = () => Array.from({ length: 30 }, (_, index) => ({
  '--a': `${360 / 30 * index + Math.random() * 10}deg`,
  '--d': `${70 + Math.random() * 140}px`,
  '--s': `${8 + Math.random() * 12}px`,
  '--t': `${0.7 + Math.random() * 0.5}s`,
}) as CSSProperties)

const stop = (event: { stopPropagation: () => void }) => event.stopPropagation()

type Phase = 'closed' | 'opening' | 'rising' | 'leaving'

/* ------------------------------------------------------------------ cover -- */

/** The opening: a sealed envelope that opens on tap and rises into the page. */
function Cover({ first, second, shortDate, hasMusic, onTap, onOpen, onDone }: {
  first: string
  second: string
  shortDate: string
  hasMusic: boolean
  onTap: () => void
  onOpen: () => void
  onDone: () => void
}) {
  const [phase, setPhase] = useState<Phase>('closed')
  const [nudge, setNudge] = useState(0)
  const [stars] = useState(burst)
  const tapped = useRef(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const root = document.documentElement
    const previous = [root.style.overflow, document.body.style.overflow]
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => { root.style.overflow = previous[0]; document.body.style.overflow = previous[1]; timers.current.forEach(clearTimeout) }
  }, [])

  const open = () => {
    if (tapped.current) return
    tapped.current = true
    onTap()
    window.scrollTo(0, 0)
    try { navigator.vibrate?.(22) } catch { /* vibration is optional */ }
    const [toRise, toLeave, toDone] = reducedMotion() ? [0, 0, 450] : [850, 1750, 2750]
    const at = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms))
    setPhase('opening')
    at(toRise, () => setPhase('rising'))
    at(toLeave, () => { setPhase('leaving'); onOpen() })
    at(toDone, onDone)
  }

  const onKey = (event: KeyboardEvent) => {
    if (['Enter', ' ', 'ArrowDown', 'PageDown', 'Spacebar'].includes(event.key)) { event.preventDefault(); open() }
  }

  return (
    <div className={`cs-cover cs-cover--${phase}`} role="button" tabIndex={0} aria-label="Open the invitation"
      onPointerUp={open} onTouchEnd={open} onClick={open} onKeyDown={onKey}
      onWheel={() => { if (!tapped.current) setNudge(count => count + 1) }}>
      <div className="cs-cover-pattern" />
      <Sparkles count={12} className="cs-cover-sparkles" />
      <div className="cs-lanterns">
        {LANTERNS.map(lantern => (
          <Lantern key={lantern.left} style={{ left: lantern.left, '--scale': lantern.scale, '--chain': lantern.chain, '--sway': lantern.sway, '--drop': lantern.drop } as CSSProperties} />
        ))}
      </div>
      <svg className="cs-cover-arch" viewBox="0 0 300 600" preserveAspectRatio="none" aria-hidden="true">
        <path d="M14 600V190C14 120 70 78 116 52C134 42 146 30 150 10C154 30 166 42 184 52C230 78 286 120 286 190V600" />
        <path d="M24 600V194C24 128 78 88 122 63C138 54 147 44 150 28C153 44 162 54 178 63C222 88 276 128 276 194V600" />
      </svg>
      <div className="cs-cover-inner">
        <p className="cs-cover-bismillah" lang="ar" dir="rtl">{BISMILLAH}</p>
        <p className="cs-cover-kicker">THE WEDDING OF</p>
        <h1 className={`cs-cover-names ${sizeClass(`${first} ${second}`, 20, 30)}`}>{first} <span>&amp;</span> {second}</h1>
        <div className="cs-env-float">
          <div className="cs-env-glow" />
          <div className="cs-env" key={nudge} data-nudge={nudge ? '' : undefined}>
            <div className="cs-env-back" />
            <div className="cs-env-letter">
              <span className="cs-el-kicker">Save the Date</span>
              <span className="cs-el-names">{first} &amp; {second}</span>
              <span className="cs-el-rule" />
              <span className="cs-el-date" dir="ltr">{shortDate}</span>
            </div>
            <svg className="cs-env-pocket" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="csEnvSideL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#efe2c8" /><stop offset="1" stopColor="#e6d4b2" /></linearGradient>
                <linearGradient id="csEnvSideR" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#efe2c8" /><stop offset="1" stopColor="#e3d0ac" /></linearGradient>
                <linearGradient id="csEnvBottom" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f6ecd8" /><stop offset="1" stopColor="#efe1c5" /></linearGradient>
              </defs>
              <polygon points="0,0 150,112 0,200" fill="url(#csEnvSideL)" />
              <polygon points="300,0 150,112 300,200" fill="url(#csEnvSideR)" />
              <path d="M0 200L138 104Q150 96 162 104L300 200Z" fill="url(#csEnvBottom)" />
              <path d="M0 200L138 104Q150 96 162 104L300 200" fill="none" stroke="rgba(150,105,50,.28)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              <path d="M0.5 0V199.5H299.5V0" fill="none" stroke="rgba(201,164,90,.6)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="cs-env-flap">
              <svg className="cs-flap-face cs-flap-out" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="csEnvFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3e7cf" /><stop offset="1" stopColor="#f8efdd" /></linearGradient></defs>
                <path d="M0 0H300L162 110Q150 119 138 110Z" fill="url(#csEnvFlap)" />
                <path d="M0 0L138 110Q150 119 162 110L300 0" fill="none" stroke="rgba(201,164,90,.75)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
              </svg>
              <svg className="cs-flap-face cs-flap-in" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="csEnvLiner" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a1212" /><stop offset="1" stopColor="#8e1d1d" /></linearGradient></defs>
                <path d="M0 0H300L162 110Q150 119 138 110Z" fill="url(#csEnvLiner)" />
                <path d="M14 6H286L158 102Q150 108 142 102Z" fill="none" stroke="rgba(214,178,104,.55)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <div className="cs-env-seal"><Seal first={first} second={second} /></div>
            <div className="cs-env-burst" aria-hidden="true">{stars.map((style, index) => <i key={index} className="cs-star" style={style} />)}</div>
          </div>
        </div>
        <p className="cs-cover-date" dir="ltr">{shortDate}</p>
        <p className="cs-cover-tap"><span className="cs-tap-touch">Tap to open</span><span className="cs-tap-mouse">Click to open</span></p>
        {hasMusic && <p className="cs-cover-sound">♪ best enjoyed with sound on</p>}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- sections -- */

function Hero({ ready, first, second, date }: { ready: boolean; first: string; second: string; date: string }) {
  return (
    <InvitationSection as="section" data-invite-section="hero" className="cs-page" id="page1">
      <Backdrop className={ready ? '' : 'cs-await'}>
        <Petals count={20} active={ready} />
        <Sparkles count={10} active={ready} />
        <div className="cs-p1">
          <T as="div" field="hero.badge" label="Hero · badge" className="cs-badge">WEDDING</T>
          <T as="div" field="hero.invite" label="Hero · invitation line" className="cs-invite-sub">together with our families<br />joyfully invite you to celebrate</T>
          <div className="cs-name-top"><T as="span" field="hero.first" label="Hero · first name" className={`cs-glint ${sizeClass(first)}`}>{first}</T></div>
          <div className="cs-amp-row">
            <div className="cs-amp-leaf" /><div className="cs-amp-line" />
            <div className="cs-amp-char">&amp;</div>
            <div className="cs-amp-line" /><div className="cs-amp-leaf cs-r" />
          </div>
          <div className="cs-name-bottom"><T as="span" field="hero.second" label="Hero · second name" className={`cs-glint ${sizeClass(second)}`}>{second}</T></div>
          <T as="div" field="hero.date" label="Hero · date" className="cs-date-label">{date}</T>
          <div className="cs-scroll-down">
            <T as="div" field="hero.scroll" label="Hero · scroll cue" className="cs-scroll-text">Scroll Down</T>
            <div className="cs-scroll-arrow"><span /><span /></div>
          </div>
        </div>
      </Backdrop>
    </InvitationSection>
  )
}

/** One full-height page per celebration. */
function EventPage({ event }: { event: CsEvent }) {
  const [ref, shown] = useRevealOnce<HTMLDivElement>(0.35)
  const key = `event-${event.key}`
  const name = event.title.toUpperCase()
  return (
    <InvitationSection as="section" data-invite-section={key} className="cs-page" id={`page-${event.key}`}>
      <Backdrop innerRef={ref} className={shown ? '' : 'cs-await'}>
        <Petals count={20} />
        <Sparkles count={8} />
        <div className="cs-p2">
          <div className="cs-p2-divider">
            <div className="cs-dline" /><div className="cs-dia" /><div className="cs-dleaf" /><div className="cs-dia" /><div className="cs-dleaf cs-r" /><div className="cs-dia" /><div className="cs-dline" />
          </div>
          <T as="div" field={`${key}.label`} label={`${event.title} · label`} className="cs-ceremony-lbl">{name}</T>
          {event.date && <T as="div" field={`${key}.date`} label={`${event.title} · date`} className="cs-p2-date">{longDate(event.date)}</T>}
          {event.timeText && <T as="div" field={`${key}.time`} label={`${event.title} · time`} className="cs-p2-time">{event.timeText}</T>}
          {event.venue && <T as="div" field={`${key}.venue`} label={`${event.title} · venue`} className="cs-p2-venue">{event.venue}</T>}
          {event.address && <T as="div" field={`${key}.address`} label={`${event.title} · address`} className="cs-p2-addr">{event.address}</T>}
        </div>
      </Backdrop>
    </InvitationSection>
  )
}

function Person({ prefix, name, family }: { prefix: string; name: string; family: string }) {
  return (
    <>
      <T field={`invitation.${prefix}`} label={`Invitation · ${prefix} name`} className={`cs-fi-name ${sizeClass(name)}`}>{name}</T>
      {family && <T field={`invitation.${prefix}-family`} label={`Invitation · ${prefix} family`} className="cs-fi-line cs-fi-parentage">{family}</T>}
    </>
  )
}

function Countdown({ target }: { target: number }) {
  const [now, setNow] = useState(() => Date.now())
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  useEffect(() => {
    if (!visible) return
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [visible])
  const left = Number.isFinite(target) ? Math.max(0, target - now) : 0
  const parts = [Math.floor(left / 864e5), Math.floor(left % 864e5 / 36e5), Math.floor(left % 36e5 / 6e4), Math.floor(left % 6e4 / 1e3)]
  const units = ['DAYS', 'HRS', 'MIN', 'SEC']
  return (
    <Card section="countdown" labelField="countdown.label" label="COUNTING DOWN">
      <div className="cs-cd-grid" ref={ref} data-on={visible ? '' : undefined} role="timer" aria-label="Time until the Nikah">
        {parts.map((value, index) => (
          <div key={units[index]} className="cs-cd-box">
            <span key={value} className="cs-cd-num">{String(value).padStart(2, '0')}</span>
            <span className="cs-cd-unit">{units[index]}</span>
          </div>
        ))}
      </div>
      <T as="p" field="countdown.after" label="Countdown · after" className="cs-cd-after">{left > 0 || !Number.isFinite(target) ? '…until we say Qubool' : 'Alhamdulillah — Qubool!'}</T>
    </Card>
  )
}

function Venue({ event, couple }: { event: CsEvent; couple: string }) {
  const key = `event-${event.key}`
  const apple = isApple()
  const calendar = apple ? icsDataUrl(event, couple) : googleCalendarUrl(event, couple)
  return (
    <Card section={`venue-${event.key}`} labelField={`${key}.find`} label={`FIND US · ${event.title.toUpperCase()}`}>
      {event.venue && <T as="div" field={`${key}.place`} label={`${event.title} · place`} className="cs-venue-big">{event.venue}</T>}
      {event.address && <T as="div" field={`${key}.place-address`} label={`${event.title} · place address`} className="cs-venue-addr">{event.address}</T>}
      {(event.date || event.timeText) && (
        <T as="div" field={`${key}.when`} label={`${event.title} · when`} className="cs-venue-when">
          {[event.date && longDate(event.date), event.timeText].filter(Boolean).join(' · ')}
        </T>
      )}
      <div className="cs-map-wrap">
        <iframe src={embedUrl(event)} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`${event.venue || event.title} map`} />
      </div>
      <a className="cs-cal-btn cs-go-btn" href={directionsUrl(event)} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></svg>
        Directions →
      </a>
      <a className="cs-cal-btn" href={calendar} {...(apple ? { download: `${event.key}.ics` } : { target: '_blank', rel: 'noopener noreferrer' })}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5" /></svg>
        Add to Calendar
      </a>
    </Card>
  )
}

function MusicButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button type="button" className={`cs-music${playing ? ' is-playing' : ''}`} onClick={event => { event.stopPropagation(); onToggle() }}
      aria-label={playing ? 'Pause music' : 'Play music'} aria-pressed={playing}>
      <span className="cs-mb-bars" aria-hidden="true"><i /><i /><i /><i /></span>
      <svg className="cs-mb-note" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 17.5a2.5 2.5 0 1 1-2.5-2.5c.53 0 1.02.16 1.43.44V5.2l10.5-2.1v12.4a2.5 2.5 0 1 1-2.5-2.5c.53 0 1.02.16 1.43.44V6.5L9 8.08V17.5Z" />
      </svg>
    </button>
  )
}

/* ------------------------------------------------------------------- page -- */

export default function CrimsonScroll({ details, rsvpTarget, coverOpen = false }: {
  details?: InvitationData
  rsvpTarget?: RsvpTarget
  coverOpen?: boolean
}) {
  const data = details ?? SAMPLE
  const events = useMemo(() => crimsonEvents(data), [data])
  const [open, setOpen] = useState(coverOpen)
  const [ready, setReady] = useState(coverOpen)
  const [popped, setPopped] = useState(0)
  const music = useMusic(data.music || undefined, coverOpen)

  useEffect(() => { window.scrollTo(0, 0) }, [])

  const brideFirst = !!data.brideFirst
  const first = brideFirst ? data.bride : data.groom
  const second = brideFirst ? data.groom : data.bride
  const firstFamily = joinLines(brideFirst ? data.brideFamily : data.groomFamily)
  const secondFamily = joinLines(brideFirst ? data.groomFamily : data.brideFamily)
  const couple = `${first} & ${second}`

  const lead = events.find(event => event.date) ?? events[0]
  const target = eventEpoch(lead?.date, lead?.time, data.offset)
  const leadDate = lead?.date || data.date
  const onOpen = useCallback(() => setReady(true), [])
  const onDone = useCallback(() => setOpen(true), [])
  const pop = useCallback(() => setPopped(count => count + 1), [])

  async function share() {
    const url = window.location.href.split('#')[0]
    const text = `You're invited to the wedding of ${couple} 💍`
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text, url }) } catch { /* the guest closed the sheet */ }
      return
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, '_blank', 'noopener')
  }

  return (
    <InvitationLayoutProvider layout={data.textOverrides}>
      <main className="crimson-scroll">
        {data.music && <audio ref={music.audio} src={data.music} loop preload="auto" playsInline className="cs-audio" aria-hidden="true" />}

        {!open && <Cover first={first} second={second} shortDate={dotDate(leadDate)} hasMusic={!!data.music} onTap={music.start} onOpen={onOpen} onDone={onDone} />}

        <Hero ready={ready} first={first} second={second} date={heroDate(leadDate)} />
        {events.map(event => <EventPage key={event.key} event={event} />)}

        <div className="cs-scroll">
          <div className="cs-fixed-bg"><Backdrop /></div>
          <div className="cs-cards">
            <Card section="invitation" labelField="invitation.label" label="CORDIAL INVITATION"
              top={<T as="p" field="invitation.bismillah" label="Invitation · bismillah" className="cs-arabic cs-bismillah" dir="rtl" lang="ar">{BISMILLAH}</T>}>
              <div className="cs-formal">
                {['WE CORDIALLY INVITE YOUR', 'ESTEEMED PRESENCE & BLESSINGS', 'WITH FAMILY'].map((line, index) => (
                  <T key={line} field={`invitation.line-${index + 1}`} label={`Invitation · line ${index + 1}`} className="cs-fi-line cs-fi-intro">{line}</T>
                ))}
                <div className="cs-fi-ornament"><div className="cs-fi-dot" /><div className="cs-fi-dash" /><div className="cs-fi-dot" /></div>
                <T field="invitation.occasion-1" label="Invitation · occasion 1" className="cs-fi-line cs-fi-occasion">ON THE AUSPICIOUS OCCASION OF THE</T>
                <T field="invitation.occasion-2" label="Invitation · occasion 2" className="cs-fi-line cs-fi-occasion">{`MARRIAGE OF OUR ${brideFirst ? 'DAUGHTER' : 'SON'}`}</T>
                <Person prefix="first" name={first} family={firstFamily} />
                <div className="cs-fi-with-row"><div className="cs-fi-with-line" /><span className="cs-fi-heart">♡</span><div className="cs-fi-with-line" /></div>
                <Person prefix="second" name={second} family={secondFamily} />
              </div>
            </Card>

            <Card section="scratch" labelField="scratch.label" label="A SECRET FOR YOU">
              <CrimsonScratch foilLabel="SCRATCH TO REVEAL" buttonLabel="Reveal the date" onReveal={pop}
                reveal={<>
                  <div className="cs-scratch-icon">💍</div>
                  <T as="div" field="scratch.date" label="Scratch · date" className="cs-scratch-date">{scratchLines(leadDate)[0]}<br />{scratchLines(leadDate)[1]}</T>
                  <T as="div" field="scratch.sub" label="Scratch · caption" className="cs-scratch-sub">OUR NIKAH DAY</T>
                </>}
                hint={<T as="span" field="scratch.hint" label="Scratch · hint">✦ SCRATCH TO REVEAL OUR NIKAH DATE ✦</T>} />
            </Card>

            <Countdown target={target} />

            <Card section="note" labelField="note.label" label="A NOTE FOR YOU">
              <span className="cs-big-q">"</span>
              <T field="note.text" label="Note · text" className="cs-quote">{data.message || NOTE}</T>
            </Card>

            <Card section="blessing" labelField="blessing.label" label="A BLESSING">
              <T as="p" field="blessing.arabic" label="Blessing · arabic" className="cs-arabic cs-ayah" dir="rtl" lang="ar">{AYAH}</T>
              <T field="blessing.translation" label="Blessing · translation" className="cs-quote">{AYAH_EN}</T>
              <T field="blessing.source" label="Blessing · source" className="cs-quote-src">SURAH AR-RUM · 30:21</T>
            </Card>

            {events.filter(hasPlace).map(event => <Venue key={event.key} event={event} couple={couple} />)}

            <CrimsonRsvp target={rsvpTarget} />

            <Card section="footer" className="cs-footer-card" top={<Seal first={first} second={second} className="cs-footer-seal" />}>
              <T as="div" field="footer.names" label="Footer · names" className={`cs-footer-names ${sizeClass(couple, 20, 30)}`}>{couple}</T>
              <T as="div" field="footer.date" label="Footer · date" className="cs-footer-date">{dotDate(leadDate)}</T>
              <div className="cs-footer-rule" />
              <T field="footer.dua-label" label="Footer · dua label" className="cs-footer-lbl">A DUA FOR THE NEWLYWEDS</T>
              <T as="p" field="footer.dua" label="Footer · dua" className="cs-arabic cs-dua" dir="rtl" lang="ar">{DUA}</T>
              <T field="footer.dua-translation" label="Footer · dua translation" className="cs-footer-trans">{DUA_EN}</T>
              <T field="footer.ask" label="Footer · ask" className="cs-footer-ask">Kindly remember us in your duas</T>
              <button type="button" className="cs-share-btn" onClick={share}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="18" cy="5" r="2.6" /><circle cx="6" cy="12" r="2.6" /><circle cx="18" cy="19" r="2.6" />
                  <path d="M8.3 10.8l7.4-4.4M8.3 13.2l7.4 4.4" />
                </svg>
                Share the Invitation
              </button>
            </Card>
            <DesignedByFooter />
          </div>
        </div>

        <Confetti trigger={popped} />
        {data.music && <MusicButton playing={music.playing} onToggle={music.toggle} />}
        <TapSparkles />
      </main>
    </InvitationLayoutProvider>
  )
}

/** Authored sample, shown by the `/crimson-scroll` route when no order is supplied. */
const SAMPLE: InvitationData = {
  template: CRIMSON_TEMPLATE,
  groom: 'Zayan',
  bride: 'Mariyam',
  date: '2027-02-06',
  time: '11:30',
  offset: '+05:30',
  venue: 'Al Noor Convention Hall',
  address: 'Kasaragod, Kerala',
  map: '',
  message: '',
  groomFamily: 'Ibrahim Khalil',
  brideFamily: 'Mohammed Rafeeq',
  dressCode: '',
  giftNote: '',
  music: '',
  gallery: '',
  events: [
    { id: 'nikah', title: 'Nikah Ceremony', date: '2027-02-06', time: '11:30', venue: 'Al Noor Convention Hall', address: 'Kasaragod, Kerala', map: '' },
    { id: 'reception', title: 'Wedding Reception', date: '2027-02-08', time: '12:00', venue: 'Rose Garden Hall', address: 'Surathkal, Mangaluru', map: '' },
  ],
}

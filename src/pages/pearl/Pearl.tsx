import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ReactNode, RefObject } from 'react'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import { EditableText, InvitationLayoutProvider } from '../../invitations/components/EditableText'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import PearlRsvp from './PearlRsvp'
import PearlConfetti from './PearlConfetti'
import PearlScratch from './PearlScratch'
import { downloadPearlCalendar } from './pearlCalendar'
import {
  PEARL_DEFAULTS, activeEvents, dateRange, evField, firstEvent, flag, formatClock, httpsOnly,
  parseDate, showBismillah, toPearlFields, txt,
} from './pearlFields'
import type { PearlEvent, PearlFields } from './pearlFields'
import {
  lead, unit, useFitSize,
} from './pearlFit'
import { usePearlCountdown, usePearlReveal } from './usePearlMotion'
import { usePearlMusic } from './usePearlMusic'
import './Pearl.css'

export const PEARL_TEMPLATE = 19
const ART = '/templates/pearl/'
const art = (file: string) => `${ART}${file}`
/** Drives `.pl-page` / `.pl-mirror` background layers. */
const artVar = (file: string) => ({ '--pl-art': `url(${art(file)})` }) as CSSProperties

const BISMILLAH_ALT = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
/** Used when an order has not chosen a track. */
export const PEARL_DEFAULT_MUSIC = `${ART}music.m4a`

/** Pearl's own mute control. Hidden until playback has actually started. */
function MuteButton({ muted, onToggle }: { muted: boolean | null; onToggle: () => void }) {
  if (muted === null) return null
  return (
    <button
      type="button"
      className="pl-mute"
      aria-pressed={muted}
      aria-label={muted ? 'Unmute the music' : 'Mute the music'}
      onClick={onToggle}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19.5" />
        <path d="M11.5 17h3.5l4.5-4v14l-4.5-4h-3.5z" />
        <path d={muted ? 'M23.5 17.5l5 5m0-5l-5 5' : 'M23 16.5a4.5 4.5 0 0 1 0 7M25.8 14a8 8 0 0 1 0 12'} />
      </svg>
    </button>
  )
}

/* ------------------------------------------------------------------ text -- */

type TextTag = 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'a' | 'i' | 'div'

/** Attributes the template passes through to the rendered tag. */
type PassThrough = {
  'data-rise'?: string
  'data-draw'?: string
  'aria-hidden'?: boolean | 'true' | 'false'
  dir?: 'rtl' | 'ltr'
  lang?: string
}

/** Editable text node. Centering lives on the wrapper's `translate` so
 * `EditableText` keeps sole ownership of `translate` for saved offsets. */
function Text({ as = 'p', field, label, className, style, children, ...rest }: {
  as?: TextTag; field?: string; label?: string; className?: string
  style?: CSSProperties; children?: ReactNode
} & PassThrough) {
  if (!field) {
    const Tag = as as 'p'
    return <Tag className={className} style={style} {...rest}>{children}</Tag>
  }
  return (
    <EditableText
      as={as}
      textId={`t${PEARL_TEMPLATE}.${field}`}
      label={label || field.replaceAll('.', ' · ')}
      className={className}
      style={style}
      {...rest}
    >
      {children}
    </EditableText>
  )
}

type FitProps = {
  as?: TextTag
  top: number
  x?: number
  w?: number
  size: number
  lh?: number
  track?: number
  right?: boolean
  rise?: 'up' | 'down' | null
  className?: string
  style?: CSSProperties
  field?: string
  label?: string
  children?: ReactNode
} & PassThrough

/** A line of text placed on the 1080-unit design grid. */
function Fit({
  as = 'p', top, x = 540, w, size, lh = 1.2, track, right,
  rise = 'up', className = '', style, field, label, children, ...rest
}: FitProps) {
  return (
    <span
      className="absolute"
      style={{
        top: unit(top),
        left: unit(x),
        translate: right ? '-100% 0' : '-50% 0',
        width: w ? unit(w) : undefined,
      }}
      data-rise={rise === null ? undefined : rise === 'down' ? 'down' : ''}
      {...rest}
    >
      <Text
        as={as}
        field={field}
        label={label}
        className={`block ${w ? 'w-full pl-balance' : 'whitespace-nowrap'} ${right ? 'text-right' : 'text-center'} ${className}`}
        style={{
          fontSize: unit(size),
          lineHeight: lh,
          letterSpacing: track ? `${track}em` : undefined,
          paddingLeft: track && !right ? `${track}em` : undefined,
          ...style,
        }}
      >
        {children}
      </Text>
    </span>
  )
}

/** `Fit` and `CoverText` position text by its TOP edge, so a line that has been
 * shrunk to fit keeps its top pinned and its visual centre rides upward — it
 * ends up sitting high in its slot. Nudging `top` down by half the height lost
 * holds the line's centre on the authored position at any size.
 *
 * The source does this itself for the closing couple names
 * (`+ (141.4 - coupleSize) / 2`) but not for the cover names or the celebration
 * card titles, which is why those drifted. */
function centredTop(top: number, authoredSize: number, actualSize: number, lineHeight: number) {
  return top + (authoredSize - actualSize) * lineHeight / 2
}

/** The cover artwork is positioned against `--iw` rather than the design grid,
 * with a small authored correction factor. */
const COVER_SCALE = 1.0125
const coverSize = (value: number) => `calc(${+(COVER_SCALE * value / 1080).toFixed(6)} * var(--iw))`
const coverPos = (x: number, y: number) => ({
  left: `calc(${+(COVER_SCALE * x / 1080 - 0.00556).toFixed(5)} * var(--iw))`,
  top: `calc(${+(COVER_SCALE * y / 1920 - 0.00664).toFixed(5)} * var(--ih))`,
})

/** Seconds between each hero line fading up as the film ends. */
const COVER_STEP = 0.55
/** Hero text starts revealing this many seconds before the film ends. */
const COVER_LEAD = 1.5

function CoverText({ x = 540, top, size, lh, track, right, seq = 0, className = '', field, label, children }: {
  x?: number; top: number; size: number; lh?: number; track?: number; right?: boolean
  /** Order in the end-of-film reveal; each step starts a little later. */
  seq?: number
  className?: string; field?: string; label?: string; children?: ReactNode
}) {
  return (
    <span
      className="absolute pl-seq"
      style={{
        ...coverPos(x, top),
        translate: right ? '-100% 0' : '-50% 0',
        '--seq': `${(seq * COVER_STEP).toFixed(2)}s`,
      } as CSSProperties}
    >
      <Text
        as="p"
        field={field}
        label={label}
        className={`block whitespace-nowrap ${right ? 'text-right' : 'text-center'} ${className}`}
        style={{
          fontSize: coverSize(size),
          lineHeight: lh,
          letterSpacing: track ? `${track}em` : undefined,
          paddingLeft: track && !right ? `${track}em` : undefined,
        }}
      >
        {children}
      </Text>
    </span>
  )
}

/* --------------------------------------------------------------- sections -- */

/** A full-bleed artwork panel. The image sits behind its text at z-index -1. */
function Art({ as = 'section', section, file, h = 1920, crop = 0, bg, clip = true, className = '', style, children }: {
  as?: 'section' | 'div' | 'footer' | 'article'
  section: string
  file: string
  h?: number
  /** Design units cut from the top of the artwork. */
  crop?: number
  bg?: string
  clip?: boolean
  className?: string
  style?: CSSProperties
  children?: ReactNode
}) {
  return (
    <InvitationSection
      as={as}
      data-invite-section={section}
      className={`cd-fit relative isolate ${clip ? 'overflow-hidden' : ''} ${className}`}
      style={{ minHeight: unit(h), backgroundColor: bg, ...style }}
    >
      <img
        src={art(file)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        width="1080"
        height={h}
        className="pl-art"
        style={crop ? { top: unit(-crop) } : undefined}
      />
      {children}
    </InvitationSection>
  )
}

/* -------- cover / tap to open -------- */

function TapToOpen() {
  return (
    <span
      className="pl-sans pl-cover-words absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap uppercase"
      style={{ left: '50%', top: '87.5%', fontSize: 'calc(0.034 * var(--iw))' }}
    >
      Tap to open
    </span>
  )
}

/** Tap-to-open layer. It only carries the prompt; the film itself plays in the
 * hero underneath, so its final frame stays as the hero background. */
function Cover({ data, started, onStart }: {
  data: PearlFields
  started: boolean
  onStart: () => void
}) {
  return (
    <button
      type="button"
      onClick={onStart}
      aria-label={`Open the invitation of ${data.bride_name} and ${data.groom_name}`}
      className="pl-frame absolute inset-x-0 top-0 z-10 block w-full overflow-hidden"
      style={{
        height: 'var(--cd-screen)',
        opacity: started ? 0 : 1,
        pointerEvents: started ? 'none' : undefined,
        transition: 'opacity 0.5s ease',
      }}
    >
      <span
        aria-hidden="true"
        className="pl-spill"
        style={{ left: '49.3%', top: '46.7%', width: 'calc(0.42 * var(--iw))', '--cd-light': 'rgb(255 228 200 / var(--cd-glow, 1))' } as CSSProperties}
      />
      <TapToOpen />
    </button>
  )
}

/* -------- hero -------- */

/** The ornate monogram frame, in the film's 720x1280 pixels. The film's last
 * frame does not include it; `mono-frame.webp` is its linework lifted from
 * `cover.webp` on a transparent ground, so it sits on the film's pearl without
 * a patch. The couple's logo (`logo.webp`, trimmed, transparent) sits inside
 * it, within the frame's clear opening (~164 wide, narrowing top and bottom),
 * and both fade up together. `LOGO` is a fraction of the frame's box. */
const MONO_FRAME = { x: 255, y: 228, w: 210, h: 292 }
const LOGO = { left: 0.255, top: 0.271, width: 0.49, height: 0.479 }

/** The opening film plays here and holds its last frame as the hero
 * background; there is no separate cover photo. As the film nears its end the
 * monogram, names and hint fade up one after another (`pl-text-in`). The
 * section is at least one screen tall, with the film and text centred in it. */
function Hero({ data, headingLevel, video, started, textIn, onNearEnd, onEnded }: {
  data: PearlFields
  headingLevel: 1 | 2
  video: RefObject<HTMLVideoElement | null>
  started: boolean
  textIn: boolean
  onNearEnd: () => void
  onEnded: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const Heading = `h${headingLevel}` as 'h1'
  const nameSize = useFitSize(ref, '.pl-script', [data.bride_name, data.groom_name], 193.2, 640, { word: 0.25 })

  return (
    <div className="relative">
      {!started && <div aria-hidden="true" className="pl-mirror" style={artVar('opening-v2.webp')} />}
      <InvitationSection
        as="section"
        data-invite-section="hero"
        data-hero
        tabIndex={-1}
        className="pl-hero cd-clip-frame cd-fit relative w-full overflow-hidden"
        style={{ minHeight: `max(${unit(1920)}, var(--cd-screen))` }}
      >
        <video
          ref={video}
          muted
          playsInline
          preload="metadata"
          poster={art('opening-v2.webp')}
          aria-hidden="true"
          className="cd-clip"
          onTimeUpdate={event => {
            const element = event.currentTarget
            if (element.duration && element.duration - element.currentTime <= COVER_LEAD) onNearEnd()
          }}
          onEnded={onEnded}
        >
          <source src={art('opening-v2-av1.webm')} type='video/webm; codecs="av01.0.05M.08"' />
          <source src={art('opening-v2.mp4')} type="video/mp4" />
        </video>
        <Heading className="sr-only">{data.bride_name} &amp; {data.groom_name}</Heading>
        <div
          ref={ref}
          aria-hidden={!textIn}
          className={`absolute inset-x-0 pl-cover ${textIn ? 'pl-text-in' : ''}`}
          style={{ top: 'calc(50% - var(--ih) / 2)', height: 'var(--ih)' }}
        >
          <span
            aria-hidden="true"
            className="pl-seq pl-cover-frame absolute overflow-hidden"
            style={{
              left: `${(MONO_FRAME.x / 720) * 100}%`,
              top: `${(MONO_FRAME.y / 1280) * 100}%`,
              width: `${(MONO_FRAME.w / 720) * 100}%`,
              height: `${(MONO_FRAME.h / 1280) * 100}%`,
            }}
          >
            <img
              src={art('mono-frame.webp')}
              alt=""
              decoding="async"
              width="316"
              height="438"
              className="absolute inset-0 block h-full w-full max-w-none"
            />
            <img
              src={art('logo.webp')}
              alt=""
              decoding="async"
              width="652"
              height="884"
              className="absolute block max-w-none"
              style={{
                left: `${LOGO.left * 100}%`,
                top: `${LOGO.top * 100}%`,
                width: `${LOGO.width * 100}%`,
                height: `${LOGO.height * 100}%`,
              }}
            />
          </span>
          {txt(data.cover_intro) && (
            <CoverText top={829}
              size={txt(data.cover_intro).length > 16 ? 24 : 34.167} lh={1.185}
              track={txt(data.cover_intro).length > 16 ? 0.2 : 0.338} seq={1}
              className="pl-base uppercase pl-intro" field="cover.intro" label="Cover · intro">
              {txt(data.cover_intro)}
            </CoverText>
          )}
          <CoverText x={540.5} top={centredTop(884, 193.2, nameSize, 1.185)} size={nameSize} lh={1.185} seq={2}
            className="pl-script" field="cover.bride" label="Cover · bride">
            {txt(data.bride_name)}
          </CoverText>
          {txt(data.names_joiner) && (
            <CoverText top={1119} size={49.9} lh={1.185} seq={3} className="pl-base pl-cover-amp">
              {txt(data.names_joiner)}
            </CoverText>
          )}
          <CoverText top={centredTop(1172, 193.2, nameSize, 1.185)} size={nameSize} lh={1.185} seq={4}
            className="pl-script" field="cover.groom" label="Cover · groom">
            {txt(data.groom_name)}
          </CoverText>
          {txt(data.cover_hint) && (
            <CoverText x={539.5} top={1441} size={18.417} lh={1.185} track={0.187} seq={5}
              className="pl-base italic uppercase pl-hint" field="cover.hint" label="Cover · hint">
              {txt(data.cover_hint)}
            </CoverText>
          )}
          <span
            aria-hidden="true"
            className="absolute pl-seq pointer-events-none"
            style={{
              ...coverPos(539.5, 1478),
              translate: '-50% 0',
              '--seq': `${(5 * COVER_STEP).toFixed(2)}s`,
            } as CSSProperties}
          >
            <svg
              className="pl-hint-arrow block"
              style={{ width: coverSize(56), height: coverSize(120) }}
              viewBox="0 0 24 52"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 1v44" stroke="#453933" strokeWidth="1.6" />
              <path d="M12 51L4.5 38.5 12 42l7.5-3.5z" fill="#453933" stroke="#453933" strokeWidth="0.8" />
            </svg>
          </span>
        </div>
      </InvitationSection>
    </div>
  )
}

/* -------- invitation wording -------- */

/* The wording sits in one frame artwork, `invitation-frame2.jpg` (720x1280),
 * drawn 18% wider than the column so its carved pillars sit near the edges
 * (outer edges at ~25 and ~1053 units, opening ~149..947). Its pillar ornament
 * repeats every ~55 rows, so the frame is cut into hard-edged pieces of that
 * one image: the top (rows 0-300), whole repeats of `invitation-tile2.jpg`
 * (rows 300-355), and the bottom (rows 960-1280, chosen because row 960
 * matches row 300). The number of repeats is measured from the text, so the
 * frame always ends just below it and the ornament never breaks mid-leaf.
 * Values are design units; one source pixel is FRAME_PX units. */
const FRAME = 'invitation-frame2.jpg'
const FRAME_TILE = 'invitation-tile2.jpg'
const FRAME_PX = 1.5 * 1.18
const FRAME_W = 720 * FRAME_PX
const FRAME_LEFT = (1080 - FRAME_W) / 2
const FRAME_TOP_H = 300 * FRAME_PX
const FRAME_TILE_H = 55 * FRAME_PX
const FRAME_BOTTOM_FROM = 960 * FRAME_PX
const FRAME_BOTTOM_H = (1280 - 960) * FRAME_PX
/** Text starts below the arch's narrow crown and ends above the bottom curve. */
const FRAME_PAD_TOP = 400
const FRAME_PAD_BOTTOM = 330
/** Width of the text column; the opening between the pillars is ~798. */
const FRAME_TEXT_WIDTH = 700

/** Whole tile repeats needed so the frame's opening holds the text column. */
function useFrameRepeats(column: RefObject<HTMLElement | null>) {
  const [repeats, setRepeats] = useState(0)
  useLayoutEffect(() => {
    const text = column.current
    const box = text?.parentElement
    if (!box || !text || typeof ResizeObserver === 'undefined') return
    const measure = () => {
      const perUnit = box.clientWidth / 1080
      if (!perUnit) return
      const need = FRAME_PAD_TOP + text.offsetHeight / perUnit + FRAME_PAD_BOTTOM
      setRepeats(Math.max(0, Math.ceil((need - FRAME_TOP_H - FRAME_BOTTOM_H) / FRAME_TILE_H)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    observer.observe(text)
    return () => observer.disconnect()
  }, [column])
  return repeats
}

/** value, size, line-height, gap above, classes, tracking, extra style, text id.
 * The id travels with the row so filtering hidden rows never renumbers it. */
type WordingRow = [ReactNode, number, number, number, string, number, CSSProperties?, string?]

function Wording({ data }: { data: PearlFields }) {
  // One ref serves both jobs: font measurement reads `.pl-oval` from inside it,
  // and the height fit measures the column itself.
  const ref = useRef<HTMLDivElement>(null)
  const repeats = useFrameRepeats(ref)
  // Family lines keep the order's own casing.
  const soft = 'pl-base pl-soft whitespace-pre-line'
  const fullNameSize = useFitSize(
    ref, '.pl-oval', [data.bride_full_name, data.groom_full_name], 95.5, FRAME_TEXT_WIDTH - 40,
    { upper: true, track: 0.075 },
  )

  const rows: WordingRow[] = [
    [
      showBismillah(data) ? (
        <img
          src={art('bismillah.webp')}
          alt={BISMILLAH_ALT}
          lang="ar"
          width="368"
          height="82"
          className="block max-w-none"
          style={{ width: unit(368 * 1.3), height: unit(82 * 1.3), margin: `${unit(40)} 0 ${unit(-8.8)}` }}
        />
      ) : '',
      0, 0, 0, '', 0,
    ],
    // The welcome message (`intro_line`) leads, then name, family, name, family.
    [data.intro_line, 30, 1.5, 44, 'pl-base pl-soft whitespace-pre-line italic', 0.02, { maxWidth: unit(660) }, 'intro'],
    [data.bride_full_name, fullNameSize, 1.0125, 60, 'pl-oval uppercase pl-name', 0.075, undefined, 'bride-full'],
    [data.bride_parents, 30, 1.4, 12, soft, 0.02, undefined, 'bride-parents'],
    [data.bride_line, 30, 1.4, 12, soft, 0.02, undefined, 'bride-line'],
    [data.names_joiner, 95.5, 1.0125, 24, 'pl-oval pl-name-amp', 0],
    [data.groom_full_name, fullNameSize, 1.0125, 0, 'pl-oval uppercase pl-name-2', 0.075, undefined, 'groom-full'],
    [data.groom_parents, 30, 1.4, 12, soft, 0.02, undefined, 'groom-parents'],
  ]

  const frameStyle = { left: unit(FRAME_LEFT), width: unit(FRAME_W), height: unit(1280 * FRAME_PX) }

  return (
    <InvitationSection
      as="section"
      data-invite-section="names"
      className="cd-fit pl-names relative isolate flex flex-col justify-center overflow-hidden"
      style={{
        height: unit(FRAME_TOP_H + repeats * FRAME_TILE_H + FRAME_BOTTOM_H),
        paddingTop: unit(FRAME_PAD_TOP),
        paddingBottom: unit(FRAME_PAD_BOTTOM),
      }}
    >
      <span
        aria-hidden="true"
        className="pl-rail"
        style={{
          top: unit(FRAME_TOP_H),
          height: unit(repeats * FRAME_TILE_H),
          backgroundImage: `url(${art(FRAME_TILE)})`,
          backgroundSize: `${unit(FRAME_W)} ${unit(FRAME_TILE_H)}`,
          backgroundPosition: `${unit(FRAME_LEFT)} 0`,
        }}
      />
      <div aria-hidden="true" className="pl-cap" style={{ top: 0, height: unit(FRAME_TOP_H) }}>
        <img src={art(FRAME)} alt="" loading="lazy" decoding="async" width="720" height="1280"
          className="absolute top-0 block max-w-none" style={frameStyle} />
      </div>
      <div aria-hidden="true" className="pl-cap" style={{ bottom: 0, height: unit(FRAME_BOTTOM_H) }}>
        <img src={art(FRAME)} alt="" loading="lazy" decoding="async" width="720" height="1280"
          className="absolute block max-w-none" style={{ ...frameStyle, top: unit(-FRAME_BOTTOM_FROM) }} />
      </div>
      <div
        ref={ref}
        className="mx-auto flex flex-col items-center text-center"
        style={{ width: unit(FRAME_TEXT_WIDTH), maxWidth: '100%' }}
      >
        {rows
          .filter(([value]) => (typeof value === 'string' ? txt(value) : value))
          .map(([value, size, lh, gap, className, track, extra, field], index) =>
            typeof value === 'string' ? (
              <Text
                key={field ?? index}
                as="p"
                data-rise=""
                field={field ? `names.${field}` : undefined}
                label={field ? `Invitation · ${field.replaceAll('-', ' ')}` : undefined}
                className={`${className} max-w-full break-words`}
                style={{
                  fontSize: unit(size),
                  lineHeight: lh,
                  marginTop: index ? unit(gap) : undefined,
                  letterSpacing: track ? `${track}em` : undefined,
                  paddingLeft: track ? `${track}em` : undefined,
                  ...extra,
                }}
              >
                {txt(value)}
              </Text>
            ) : (
              <span key={index} data-rise="" className="block">{value}</span>
            ),
          )}
      </div>
    </InvitationSection>
  )
}

/* -------- countdown -------- */

const COUNTDOWN_GRID = {
  days: 346,
  centres: [483, 672.5, 853],
  colons: [391.5, 590, 778.5],
  labels: [291.5, 474.5, 663, 851.5],
}
/** The timer and its labels sit this much lower than authored, so the date
 * revealed by the scratch card fits under the divider (~322..358). */
const COUNTDOWN_DROP = 60

function Countdown({ data }: { data: PearlFields }) {
  const next = firstEvent(data)
  const parts = usePearlCountdown(next.wedding_date, next.ceremony_time, data.offset)
  const range = dateRange(data)
  const [revealed, setRevealed] = useState(false)
  const reveal = useCallback(() => setRevealed(true), [])
  const figures = 'pl-g font-bold lining-nums tabular-nums'

  return (
    <Art section="countdown" file="countdown.webp" h={812} bg="#e0ccbe" clip={false} className="pl-count">
      <h2>
        <Fit as="span" rise="down" top={83 - lead(38.55, 1.4)} x={539.5} size={38.55} lh={1.4} track={0.418}
          className="pl-base uppercase">
          Countdown to
        </Fit>
        <span className="sr-only"> </span>
        <Fit as="span" rise="down" top={154} size={121.6} lh={1} track={-0.0298}
          className="pl-script pl-special" style={{ paddingLeft: 0 }}>
          Our Special Day
        </Fit>
      </h2>
      <div
        aria-hidden={revealed}
        className={`pl-count-scratch absolute inset-x-0 flex justify-center ${revealed ? 'pl-off' : ''}`}
        style={{ top: unit(420) }}
      >
        <PearlScratch onReveal={reveal} width={860} />
      </div>
      <div aria-hidden={!revealed} className={`pl-count-body ${revealed ? 'pl-on' : ''}`}>
        {range && (
          <Fit top={380} size={40} lh={1} track={0.2} className="pl-base font-bold uppercase">
            {range}
          </Fit>
        )}
        <div role="timer" aria-label="Time until the celebrations">
          {parts.map(([value, label], index) => (
            <span key={label}>
              <Fit
                as="span"
                top={405 + COUNTDOWN_DROP}
                x={index === 0 ? COUNTDOWN_GRID.days : COUNTDOWN_GRID.centres[index - 1]}
                right={index === 0}
                size={110}
                lh={1}
                track={0.06}
                className={figures}
              >
                {String(value).padStart(2, '0')}
              </Fit>
              {index > 0 && (
                <Fit as="span" aria-hidden="true" top={394.7 + COUNTDOWN_DROP} x={COUNTDOWN_GRID.colons[index - 1]}
                  size={120} lh={1} className="pl-g font-bold">
                  :
                </Fit>
              )}
              <Fit as="span" top={531 + COUNTDOWN_DROP} x={COUNTDOWN_GRID.labels[index]} size={30} lh={1.2}
                track={0.075} className="pl-g font-medium uppercase">
                {label}
              </Fit>
            </span>
          ))}
        </div>
        <div data-rise="" className="absolute inset-x-0 flex justify-center" style={{ top: unit(660) }}>
          <button
            type="button"
            onClick={() => downloadPearlCalendar(data)}
            className={PILL}
            style={{ width: unit(540), height: unit(104), fontSize: unit(34), letterSpacing: '0.12em', paddingLeft: '0.12em' }}
          >
            Add to calendar
          </button>
        </div>
      </div>
      <PearlConfetti fire={revealed} />
    </Art>
  )
}

/* -------- one ceremony -------- */

/** Empty top band of `event.webp` cut away, keeping its gold crown ornament
 * (~165..255) just above the pill card. Every vertical position below is
 * authored on the full artwork and lifted by this amount. */
const CEREMONY_CROP = 50
const DETAIL_SHIFT = 4 - CEREMONY_CROP
const DETAIL_TRACK = -0.07
/** Top of the venue line in the celebration card (same frame as `line()`). */
const VENUE_TOP = 1257 + DETAIL_SHIFT - 1 - 44.85 * 0.2 / 2
/** `event.webp` is split between its ginkgo divider (~637..690) and the date
 * row (calendar icon from ~810); everything below moves down by STAGE_GAP to
 * make room for the stage art, so the icons stay beside their text. */
const STAGE_SPLIT = 745
const STAGE_W = 690
const STAGE_H = (STAGE_W * 284) / 518
/** Room above the stage for the "The celebration will take place at" line. */
const STAGE_LEAD = 90
const STAGE_PAD = 40
const STAGE_GAP = Math.round(STAGE_LEAD + STAGE_H + 2 * STAGE_PAD)
const PILL = 'pl-pill flex shrink-0 items-center justify-center font-serif font-semibold uppercase'
const PILL_STYLE: CSSProperties = {
  width: unit(781),
  height: unit(182),
  fontSize: unit(54.4),
  letterSpacing: '0.111em',
  paddingLeft: '0.111em',
}

function Chevron() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 41"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute"
      style={{ left: unit(676), top: unit(73), width: unit(22), height: unit(41) }}
    >
      <path d="M2 2l18 18.5L2 39" />
    </svg>
  )
}

/** `pill-card.jpg` (1280x720) is a blank pearl pill with a ginkgo leaf at its
 * right end; the pill spans 4.4-95.2% of its width and 26.9-72.1% of its
 * height. Drawn 960 wide (540 tall) it is ~872 x 244. Only a window around the
 * pill is shown (`cut`), so the image's own background never reaches the
 * artwork's ornaments. Positions are on the full artwork, lifted by the crop:
 * the pill sits between `event.webp`'s gold crown (~165..255) and ginkgo
 * divider (~637..690), with its top edge at 324 and centre at 446. The title
 * is centred in the pill's empty part, left of the leaf (from x ~744). */
const PILL_CARD = {
  file: 'pill-card.jpg', w: 960, h: 540,
  cut: { from: 121, to: 413 }, top: 300 - CEREMONY_CROP,
  centreY: 446 - CEREMONY_CROP, textX: 438, textWidth: 520,
}

/** Equal so the venue pin, which Google centres in the frame, stays centred in
 * the visible window. The bottom needs ~110px to clear the satellite toggle and
 * fullscreen button that sit above the attribution bar. */

const MAP_CARD_PX = 120
const MAP_FOOTER_PX = MAP_CARD_PX

/* Line-art stage (curtains, pillars, chandeliers, arch, dais, tables) drawn
 * in a 518 x 284 frame. Strokes use currentColor, so the parent sets the ink. */
const CURTAIN_MIRROR = 'matrix(-1 0 0 1 518 0)'

function StageTable({ x, y, rx }: { x: number; y: number; rx: number }) {
  const ry = rx * 0.32
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} />
      <path d={`M${x - rx} ${y}V${y + 9}A${rx} ${ry} 0 0 0 ${x + rx} ${y + 9}V${y}`} />
      <path d={`M${x} ${y - 2}V${y - 12}`} />
      <circle cx={x} cy={y - 15} r={3.5} />
    </g>
  )
}

function VenueStage() {
  const curtain = (
    <>
      <path d="M20 34C12 100 14 150 22 186" />
      <path d="M86 34C80 100 82 150 90 186" />
      <path d="M22 186Q56 196 90 186" />
      <path d="M36 44Q30 112 37 180M52 44Q47 112 53 182M68 44Q63 112 69 182" />
    </>
  )
  const pillar = (
    <>
      <rect x="148" y="84" width="16" height="96" />
      <rect x="144" y="78" width="24" height="7" />
      <rect x="144" y="178" width="24" height="6" />
      <path d="M153 94V172M159 94V172" />
    </>
  )
  const chandelier = (
    <>
      <path d="M156 34V46M150 58Q146 66 151 70M162 58Q166 66 161 70M156 60V72" />
      <circle cx={156} cy={54} r={6} />
      <circle cx={156} cy={75} r={2.5} />
    </>
  )

  return (
    <svg
      viewBox="0 0 518 284"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="block h-full w-full overflow-visible"
    >
      <path d="M14 30H504" />
      <path d="M15 34Q45.5 46 76 34Q106.5 46 137 34Q167.5 46 198 34Q228.5 46 259 34Q289.5 46 320 34Q350.5 46 381 34Q411.5 46 442 34Q472.5 46 503 34" />
      <g>{curtain}</g>
      <g transform={CURTAIN_MIRROR}>{curtain}</g>
      <g>{pillar}</g>
      <g transform={CURTAIN_MIRROR}>{pillar}</g>
      <g>{chandelier}</g>
      <g transform={CURTAIN_MIRROR}>{chandelier}</g>
      <path d="M258 34V52M244 66Q250 74 258 70Q266 74 272 66M258 70V84" />
      <circle cx={258} cy={60} r={8} />
      <circle cx={258} cy={90} r={4} />
      <path d="M208 182V132Q208 98 258 96Q308 98 308 132V182" />
      <path d="M216 182V134Q216 106 258 104Q300 106 300 134V182" />
      <path d="M230 182V140Q230 122 258 120Q286 122 286 140V182M258 121V182" />
      <path d="M178 180H338V189H178Z" />
      <path d="M204 189L192 246M312 189L324 246" />
      <path d="M258 192V246" strokeDasharray="2 4" />
      <StageTable x={69} y={212} rx={29} />
      <StageTable x={124} y={190} rx={24} />
      <StageTable x={162} y={222} rx={24} />
      <StageTable x={388} y={190} rx={19} />
      <StageTable x={348} y={222} rx={28} />
      <StageTable x={446} y={212} rx={28} />
    </svg>
  )
}

function Ceremony({ event, data }: { event: PearlEvent; data: PearlFields }) {
  const date = parseDate(data[event.date] as string)
  const title = txt(evField(data, event, 'title'))
  // Measured with the real script face, so the title fills the pill's clear
  // area; the 0.4 factor is only the pre-load estimate.
  const titleRef = useRef<HTMLDivElement>(null)
  const titleSize = useFitSize(titleRef, '.pl-pill-title', [title], 110, PILL_CARD.textWidth, { factor: 0.4, word: 0.1 })
  const maps = flag(data, 'show_map') ? httpsOnly(evField(data, event, 'maps_url')) : undefined
  const notes = txt(evField(data, event, 'notes'))
  const address = txt(evField(data, event, 'address'))
  const mapQuery = [txt(evField(data, event, 'venue')), address].filter(Boolean).join(', ')
  const line = (size: number, track: number, top: number, left: number): CSSProperties => ({
    top: unit(top + DETAIL_SHIFT + STAGE_GAP),
    left: unit(left),
    fontSize: unit(size),
    lineHeight: 1,
    letterSpacing: `${track + DETAIL_TRACK}em`,
  })

  return (
    <Art
      section={event.key}
      file="event.webp"
      h={1920 - CEREMONY_CROP + STAGE_GAP}
      crop={CEREMONY_CROP}
      className="pl-detail flex flex-col"
      style={{
        paddingTop: unit(VENUE_TOP + STAGE_GAP),
        paddingBottom: unit(203),
        paddingLeft: unit(390),
        paddingRight: unit(110),
      }}
    >
      <span aria-hidden="true" className="pl-tile" style={{ top: unit(1920 - CEREMONY_CROP + STAGE_GAP) }} />
      <span
        aria-hidden="true"
        className="pl-tile"
        style={{ top: unit(STAGE_SPLIT - CEREMONY_CROP), bottom: 'auto', height: unit(STAGE_GAP) }}
      />
      <div
        aria-hidden="true"
        className="absolute left-0 w-full overflow-hidden"
        style={{ top: unit(STAGE_SPLIT - CEREMONY_CROP + STAGE_GAP), height: unit(1920 - STAGE_SPLIT), zIndex: -1 }}
      >
        <img
          src={art('event.webp')}
          alt=""
          loading="lazy"
          decoding="async"
          width="1080"
          height="1920"
          className="pl-art"
          style={{ top: unit(-STAGE_SPLIT) }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pl-pill-card absolute overflow-hidden"
        style={{
          top: unit(PILL_CARD.top),
          left: unit((1080 - PILL_CARD.w) / 2),
          width: unit(PILL_CARD.w),
          height: unit(PILL_CARD.cut.to - PILL_CARD.cut.from),
          zIndex: -1,
        }}
      >
        <img
          src={art(PILL_CARD.file)}
          alt=""
          loading="lazy"
          decoding="async"
          width="1280"
          height="720"
          className="absolute left-0 block max-w-none"
          style={{ top: unit(-PILL_CARD.cut.from), width: unit(PILL_CARD.w), height: unit(PILL_CARD.h) }}
        />
      </div>
      <div ref={titleRef}>
        <Fit
          as="h2"
          rise="down"
          top={PILL_CARD.centreY - titleSize * 0.9004 / 2}
          x={PILL_CARD.textX}
          size={titleSize}
          lh={0.9004}
          className="pl-pill-title pl-brown"
          style={{ paddingLeft: 0 }}
          field={`${event.key}.title`}
          label={`${event.key} · title`}
        >
          {title}
        </Fit>
      </div>
      {date && (
        <p data-rise="" className="absolute whitespace-nowrap pl-d" style={line(44.85, 0.1499, 1037, 392)}>
          {date.weekday}
        </p>
      )}
      {date && (
        <p data-rise="" className="absolute whitespace-nowrap pl-d" style={line(48.59, 0.1499, 1108, 389)}>
          {`${date.day} ${date.month} ${date.year}`}
        </p>
      )}
      <p data-rise="" className="absolute whitespace-nowrap pl-d" style={line(48.59, 0.1499, 1287, 393)}>
        {formatClock(evField(data, event, 'time'))}
      </p>
      <Fit
        top={STAGE_SPLIT - CEREMONY_CROP + STAGE_PAD}
        size={30}
        lh={1.4}
        track={0.2}
        className="pl-base font-medium uppercase pl-brown"
        field={`${event.key}.lead`}
        label={`${event.key} · lead-in`}
      >
        The celebration will take place at
      </Fit>
      <div
        data-rise=""
        aria-hidden="true"
        className="pointer-events-none absolute pl-brown"
        style={{
          top: unit(STAGE_SPLIT - CEREMONY_CROP + STAGE_LEAD + STAGE_PAD),
          left: unit((1080 - STAGE_W) / 2),
          width: unit(STAGE_W),
          height: unit(STAGE_H),
        }}
      >
        <VenueStage />
      </div>
      <div
        className="absolute text-left"
        style={{ top: unit(795 + DETAIL_SHIFT + STAGE_GAP - 5), left: unit(390), right: unit(110) }}
      >
        <Text
          as="p"
          data-rise=""
          field={`${event.key}.venue`}
          label={`${event.key} · venue`}
          className="pl-d break-words"
          style={{ fontSize: unit(44.85), lineHeight: 1.2, letterSpacing: `${0.1499 + DETAIL_TRACK}em` }}
        >
          {txt(evField(data, event, 'venue'))}
        </Text>
        {address && (
          <Text
            as="p"
            data-rise=""
            field={`${event.key}.address`}
            label={`${event.key} · address`}
            className="pl-d break-words"
            style={{
              fontSize: unit(33.74),
              lineHeight: 1,
              marginTop: unit(73 - 44.85 * 1.1),
              marginLeft: unit(3),
              letterSpacing: `${0.2998 + DETAIL_TRACK}em`,
            }}
          >
            {address}
          </Text>
        )}
      </div>
      <div className="text-left" style={{ minHeight: unit(150) }}>
        {notes && (
          <Text
            as="p"
            data-rise=""
            field={`${event.key}.notes`}
            label={`${event.key} · notes`}
            className="font-serif font-medium italic whitespace-pre-line break-words"
            style={{ fontSize: unit(36), lineHeight: 1.45, marginTop: unit(150) }}
          >
            {notes}
          </Text>
        )}
      </div>
      <div className="flex-1" style={{ minHeight: unit(60) }} />
      <div className="flex flex-col items-center" style={{ marginLeft: unit(-224), width: unit(781) }}>
        {maps && mapQuery && (
          <div
            data-rise=""
            className="pl-map relative w-full overflow-hidden"
            style={{ height: unit(460), marginBottom: unit(56), borderWidth: unit(4), borderRadius: unit(40) }}
          >
            {/* Google draws its place card and "View larger map" link in the
                top-left corner, and its map-type toggle, fullscreen button and
                attribution bar along the bottom, all in fixed pixels. The frame
                overflows the clip by those amounts. */}
            <iframe
              title={`Map of ${txt(evField(data, event, 'venue')) || title}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute left-0 block w-full border-0"
              style={{ top: `-${MAP_CARD_PX}px`, height: `calc(100% + ${MAP_CARD_PX + MAP_FOOTER_PX}px)` }}
            />
          </div>
        )}
        {maps && (
          <a
            data-rise=""
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Get directions to ${title}`}
            className={`relative ${PILL}`}
            style={PILL_STYLE}
          >
            <span style={{ translate: `${unit(-10.5)} ${unit(3)}`, fontSize: unit(56) }}>Get directions</span>
            <Chevron />
          </a>
        )}
      </div>
    </Art>
  )
}

/* -------- respond -------- */

function Respond({ rsvpHref, onRsvp }: { rsvpHref: string; onRsvp: () => void }) {
  return (
    <Art section="respond" file="respond.webp" bg="#f4e2d2" className="pl-respond">
      <span
        aria-hidden="true"
        className="pl-under"
        style={{ left: unit(255), top: unit(1400), width: unit(567), height: unit(101) }}
      />
      <h2 className="pl-script">
        <Fit as="span" rise="down" top={833} x={621.5} size={121.8} lh={0.84} className="block pl-kindly">
          Kindly
        </Fit>
        <span className="sr-only"> </span>
        <Fit as="span" rise="down" top={789 + 121.8 * 0.84} x={539.5} size={215.2} lh={0.84}
          className="block pl-respond-word">
          Respond
        </Fit>
      </h2>
      <Fit top={1259 - lead(38.08, 1.4)} x={539.5} size={38.08} lh={1.4} track={0.265}
        className="pl-e font-bold pl-delighted">
        We would be delighted<br />to have you with us
      </Fit>
      <a
        data-rise=""
        href={rsvpHref}
        onClick={event => { event.preventDefault(); onRsvp() }}
        className="pl-rsvp absolute block"
        style={{ left: unit(245), top: unit(1391), width: unit(587), height: unit(119) }}
      >
        <span
          className="absolute whitespace-nowrap font-serif font-medium uppercase"
          style={{
            left: unit(500.5 - 245),
            top: unit(32),
            translate: '-50% 0',
            fontSize: unit(40.5),
            lineHeight: 1.6,
            letterSpacing: '0.24em',
            paddingLeft: '0.24em',
          }}
        >
          RSVP now
        </span>
      </a>
    </Art>
  )
}

/* -------- closing -------- */

function Closing({ data }: { data: PearlFields }) {
  const title = txt(data.closing_title)
  const line = txt(data.closing_line)

  return (
    <Art
      as="footer"
      section="footer"
      file="verse.webp"
      h={1360}
      bg="#dccbbd"
      className="pl-brown flex flex-col items-center justify-center text-center"
      style={{
        paddingTop: unit(340),
        paddingBottom: unit(220),
        paddingInline: unit(60),
      }}
    >
      {title && (
        <Text
          as="h2"
          data-rise="down"
          className="pl-script"
          field="footer.title"
          label="Closing · title"
          style={{ fontSize: unit(176), lineHeight: 1.05 }}
        >
          {title}
        </Text>
      )}
      <img
        data-draw=""
        src={art('divider.webp')}
        alt=""
        aria-hidden="true"
        width="1020"
        height="116"
        className="block h-auto max-w-none shrink-0"
        style={{ width: unit(860), marginTop: unit(24) }}
      />
      {line && (
        <Text
          as="p"
          data-rise=""
          className="pl-base italic whitespace-pre-line pl-balance"
          field="footer.closing"
          label="Closing · line"
          style={{
            fontSize: unit(44),
            lineHeight: 1.8,
            letterSpacing: '0.01em',
            marginTop: unit(40),
            maxWidth: unit(860),
          }}
        >
          {line}
        </Text>
      )}
    </Art>
  )
}

/* ------------------------------------------------------------------ root -- */

/** `details` is omitted on the named `/pearl` route, which then renders the
 * authored sample content. Orders pass their own data through the adapter. */
export default function Pearl({ details, rsvpTarget, coverOpen = false, headingLevel = 1 }: {
  details?: InvitationData
  rsvpTarget?: RsvpTarget
  coverOpen?: boolean
  headingLevel?: 1 | 2
}) {
  const data = useMemo(() => (details ? toPearlFields(details) : PEARL_DEFAULTS), [details])
  const [open, setOpen] = useState(coverOpen)
  const [textIn, setTextIn] = useState(coverOpen)
  const root = useRef<HTMLDivElement>(null)
  usePearlReveal(root, open)

  // An order's chosen track wins; otherwise Pearl's own default plays.
  const track = details?.music || PEARL_DEFAULT_MUSIC
  const music = usePearlMusic(track, coverOpen)

  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(coverOpen)

  /** Park the film on its last frame, for viewers who skip playback. */
  const showLastFrame = useCallback(() => {
    const element = video.current
    if (!element) return
    const seek = () => { if (element.duration) element.currentTime = Math.max(0, element.duration - 0.05) }
    if (element.readyState >= 1) seek()
    else element.addEventListener('loadedmetadata', seek, { once: true })
  }, [])

  const finish = useCallback(() => {
    setTextIn(true)
    setOpen(true)
  }, [])

  /** The tap is the user gesture that authorises audio playback. Viewers who
   * prefer reduced motion, or whose browser refuses playback, go straight to
   * the final frame. */
  function start() {
    music.start()
    setStarted(true)
    const element = video.current
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!element || reduced) { showLastFrame(); finish(); return }
    element.currentTime = 0
    element.play().catch(() => { showLastFrame(); finish() })
  }

  useEffect(() => {
    if (coverOpen) showLastFrame()
  }, [coverOpen, showLastFrame])

  const [replyOpen, setReplyOpen] = useState(false)
  /** Reveal the reply form, then bring it into view. The scroll waits a frame so
   * it targets the expanded section rather than the collapsed one. */
  const openReply = useCallback(() => {
    setReplyOpen(true)
    requestAnimationFrame(() => {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      document.getElementById('rsvp')?.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'start',
      })
    })
  }, [])

  return (
    <InvitationLayoutProvider layout={details?.textOverrides}>
      <div className="pearl min-h-svh pl-paper-bg">
        <div
          ref={root}
          className="cd-column relative mx-auto max-w-[30rem] overflow-hidden pl-paper-bg"
          style={open ? undefined : { height: 'var(--cd-screen)' }}
        >
          <audio ref={music.audio} src={track} loop preload="none" />
          <MuteButton muted={music.muted} onToggle={music.toggle} />
          {!coverOpen && <Cover data={data} started={started} onStart={start} />}
          <Hero
            data={data}
            headingLevel={headingLevel}
            video={video}
            started={started}
            textIn={textIn}
            onNearEnd={() => setTextIn(true)}
            onEnded={finish}
          />
          <div aria-hidden={!open} style={open ? undefined : { visibility: 'hidden' }}>
            <Wording data={data} />
            <Countdown data={data} />
            {activeEvents(data).map(event => <Ceremony key={event.key} event={event} data={data} />)}
            {flag(data, 'show_rsvp') && (
              <>
                <Respond rsvpHref="#rsvp" onRsvp={openReply} />
                <PearlRsvp data={data} target={rsvpTarget} open={replyOpen} />
              </>
            )}
            <Closing data={data} />
          </div>
        </div>
      </div>
    </InvitationLayoutProvider>
  )
}

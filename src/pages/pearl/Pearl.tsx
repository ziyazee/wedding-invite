import { useCallback, useMemo, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import { EditableText, InvitationLayoutProvider } from '../../invitations/components/EditableText'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import PearlRsvp from './PearlRsvp'
import {
  PEARL_DEFAULTS, PEARL_EVENTS, dateRange, evField, firstEvent, flag, formatClock, httpsOnly,
  initials, parseDate, showBismillah, toPearlFields, txt, withDefault,
} from './pearlFields'
import type { PearlEvent, PearlFields } from './pearlFields'
import {
  INK_ANCHORS, anchorStyle, lead, sampleFit, shrinkToFit, unit, useFitHeight, useFitSize, useMonogramFit,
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

function CoverText({ x = 540, top, size, lh, track, right, className = '', field, label, children }: {
  x?: number; top: number; size: number; lh?: number; track?: number; right?: boolean
  className?: string; field?: string; label?: string; children?: ReactNode
}) {
  return (
    <span className="absolute" style={{ ...coverPos(x, top), translate: right ? '-100% 0' : '-50% 0' }}>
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
function Art({ as = 'section', section, file, h = 1920, bg, clip = true, className = '', style, children }: {
  as?: 'section' | 'div' | 'footer' | 'article'
  section: string
  file: string
  h?: number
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

/** Tap-to-open envelope. The authored opening film plays over the cover and the
 * invitation dissolves in as it finishes; `onNearEnd` lifts the hero text while
 * the last second is still playing, matching the source's timing. Viewers who
 * prefer reduced motion, or whose browser refuses playback, skip straight in. */
function Cover({ data, open, onOpen, onNearEnd, onStart }: {
  data: PearlFields
  open: boolean
  onOpen: () => void
  onNearEnd: () => void
  onStart: () => void
}) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)

  const reduced = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  function start() {
    // The tap is the user gesture that authorises audio playback.
    onStart()
    const element = video.current
    if (!element || reduced) { onNearEnd(); onOpen(); return }
    setPlaying(true)
    element.currentTime = 0
    element.play().catch(() => { onNearEnd(); onOpen() })
  }

  return (
    <button
      type="button"
      onClick={start}
      aria-label={`Open the invitation of ${data.bride_name} and ${data.groom_name}`}
      className={`pl-frame absolute inset-0 z-10 block h-full w-full overflow-hidden pl-paper-bg ${playing ? '' : 'pl-mirror-frame'}`}
      style={{
        ...(playing ? {} : artVar('opening.webp')),
        opacity: open ? 0 : 1,
        pointerEvents: open ? 'none' : undefined,
        transition: 'opacity 1.1s ease 0.2s',
      }}
    >
      <video
        ref={video}
        muted
        playsInline
        preload="metadata"
        poster={art('opening.webp')}
        aria-hidden="true"
        className={`cd-clip ${ended ? 'cd-clip-drift' : ''}`}
        style={{ opacity: playing ? 1 : 0 }}
        onTimeUpdate={event => {
          const element = event.currentTarget
          if (element.duration && element.duration - element.currentTime <= 1) onNearEnd()
        }}
        onEnded={() => { setEnded(true); onOpen() }}
      >
        <source src={art('opening-av1.webm')} type='video/webm; codecs="av01.0.05M.08"' />
        <source src={art('opening.mp4')} type="video/mp4" />
      </video>
      {!playing && (
        <>
          <span
            aria-hidden="true"
            className="pl-spill"
            style={{ left: '49.3%', top: '46.7%', width: 'calc(0.42 * var(--iw))', '--cd-light': 'rgb(255 228 200 / var(--cd-glow, 1))' } as CSSProperties}
          />
          <TapToOpen />
        </>
      )}
    </button>
  )
}

/* -------- hero -------- */

function Hero({ data, tapped, headingLevel }: { data: PearlFields; tapped: boolean; headingLevel: 1 | 2 }) {
  const ref = useRef<HTMLDivElement>(null)
  const marks = initials(data)
  const [brideFit, groomFit] = useMonogramFit(ref, 'cover', marks)
  const Heading = `h${headingLevel}` as 'h1'
  const nameSize = useFitSize(ref, '.pl-script', [data.bride_name, data.groom_name], 193.2, 640, { word: 0.25 })

  return (
    <div className="relative">
      <div aria-hidden="true" className="pl-mirror" style={artVar('opening.webp')} />
      <div
        aria-hidden="true"
        className={`pl-mirror pl-mirror-end ${tapped ? 'pl-on' : ''}`}
        style={artVar('cover.webp')}
      />
      <InvitationSection
        as="section"
        data-invite-section="hero"
        data-hero
        tabIndex={-1}
        className="pl-hero cd-clip-frame cd-fit relative w-full overflow-hidden"
        style={{ minHeight: unit(1920) }}
      >
        <div aria-hidden="true" className="pl-page" style={artVar('cover.webp')} />
        <Heading className="sr-only">{data.bride_name} &amp; {data.groom_name}</Heading>
        <div ref={ref} data-rise="down" className="absolute inset-0 pl-cover">
          <CoverText {...anchorStyle(INK_ANCHORS.cover[0], brideFit)} className="pl-mono pl-initial">
            {marks[0]}
          </CoverText>
          <CoverText {...anchorStyle(INK_ANCHORS.cover[1], groomFit)} className="pl-mono pl-initial">
            {marks[1]}
          </CoverText>
          {txt(data.cover_intro) && (
            <CoverText top={829} size={34.167} lh={1.185} track={0.338}
              className="pl-base uppercase pl-intro" field="cover.intro" label="Cover · intro">
              {txt(data.cover_intro)}
            </CoverText>
          )}
          <CoverText x={540.5} top={centredTop(884, 193.2, nameSize, 1.185)} size={nameSize} lh={1.185}
            className="pl-script" field="cover.bride" label="Cover · bride">
            {txt(data.bride_name)}
          </CoverText>
          {txt(data.names_joiner) && (
            <CoverText top={1119} size={49.9} lh={1.185} className="pl-base pl-cover-amp">
              {txt(data.names_joiner)}
            </CoverText>
          )}
          <CoverText top={centredTop(1172, 193.2, nameSize, 1.185)} size={nameSize} lh={1.185}
            className="pl-script" field="cover.groom" label="Cover · groom">
            {txt(data.groom_name)}
          </CoverText>
          {txt(data.cover_hint) && (
            <CoverText x={539.5} top={1441} size={18.417} lh={1.185} track={0.187}
              className="pl-base italic uppercase pl-hint" field="cover.hint" label="Cover · hint">
              {txt(data.cover_hint)}
            </CoverText>
          )}
        </div>
      </InvitationSection>
    </div>
  )
}

/* -------- invitation wording -------- */

const NAMES_TOP = 962
/** Usable height inside the oval frame, in design units, measured from
 * `invitation.webp`: the oval's inner edge spans roughly 450..1475 of 1920. */
const OVAL_INNER_HEIGHT = 1010

/** value, size, line-height, gap above, classes, tracking, extra style, text id.
 * The id travels with the row so filtering hidden rows never renumbers it. */
type WordingRow = [ReactNode, number, number, number, string, number, CSSProperties?, string?]

function Wording({ data }: { data: PearlFields }) {
  // One ref serves both jobs: font measurement reads `.pl-oval` from inside it,
  // and the height fit measures the column itself.
  const ref = useRef<HTMLDivElement>(null)
  const [outroHead, ...outroRest] = String(data.outro_line ?? '').split('\n')
  const soft = 'pl-base uppercase pl-soft whitespace-pre-line'
  const fullNameSize = useFitSize(
    ref, '.pl-oval', [data.bride_full_name, data.groom_full_name], 95.5, 600,
    { upper: true, track: 0.075 },
  )
  const fit = useFitHeight(ref, OVAL_INNER_HEIGHT, `${data.intro_line}|${data.outro_line}|${data.bride_parents}|${data.groom_parents}`)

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
          style={{ width: unit(368), height: unit(82), margin: `${unit(-8)} 0 ${unit(-8.8)}` }}
        />
      ) : '',
      0, 0, 0, '', 0,
    ],
    [data.bride_parents, 27.3, 1.4, 52, soft, 0.069, undefined, 'bride-parents'],
    // The column is 640 units wide, but the oval is narrower than that at this
    // height, so long text wrapped at full width spills across the frame. The
    // source caps its outro row at 420 for the same reason; the welcome message
    // (which this repo maps onto intro_line) needs it too.
    [data.intro_line, 27.3, 1.4, 24, soft, 0.069, { maxWidth: unit(420) }, 'intro'],
    [data.bride_full_name, fullNameSize, 1.0125, 35.6, 'pl-oval uppercase pl-name', 0.075, undefined, 'bride-full'],
    [data.bride_line, 27.3, 1.4, 12, soft, 0.069, undefined, 'bride-line'],
    [data.names_joiner, 95.5, 1.0125, 0, 'pl-oval pl-name-amp', 0],
    [data.groom_full_name, fullNameSize, 1.0125, 0, 'pl-oval uppercase pl-name-2', 0.075, undefined, 'groom-full'],
    [data.groom_parents, 27.3, 1.4, 12, soft, 0.069, undefined, 'groom-parents'],
    [outroHead, 27.5, 1.4, 45.9, `${soft} pl-balance`, 0.031, { maxWidth: unit(420) }, 'outro'],
    ...outroRest.map((line, i) => [line, 115.8, 1.4, 10.9, 'pl-script pl-soft', 0, undefined, `outro-${i + 2}`] as WordingRow),
    [dateRange(data, '-'), 22.29, 1.4, 0, 'pl-base uppercase pl-date', 0.077],
  ]

  return (
    <Art section="names" file="invitation.webp" bg="#f8f2ee">
      <div
        ref={ref}
        data-rise="down"
        className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
        style={{
          left: '50%',
          top: unit(NAMES_TOP),
          width: unit(640),
          // Shrinks the whole block if a long welcome message outgrows the oval.
          transform: fit < 1 ? `scale(${fit.toFixed(3)})` : undefined,
        }}
      >
        {rows
          .filter(([value]) => (typeof value === 'string' ? txt(value) : value))
          .map(([value, size, lh, gap, className, track, extra, field], index) =>
            typeof value === 'string' ? (
              <Text
                key={field ?? index}
                as="p"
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
              <span key={index} className="block">{value}</span>
            ),
          )}
      </div>
    </Art>
  )
}

/* -------- countdown -------- */

const COUNTDOWN_GRID = {
  days: 346,
  centres: [483, 672.5, 853],
  colons: [391.5, 590, 778.5],
  labels: [291.5, 474.5, 663, 851.5],
}

function Countdown({ data }: { data: PearlFields }) {
  const next = firstEvent(data)
  const parts = usePearlCountdown(next.wedding_date, next.ceremony_time, data.offset)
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
      <div role="timer" aria-label="Time until the celebrations">
        {parts.map(([value, label], index) => (
          <span key={label}>
            <Fit
              as="span"
              top={405}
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
              <Fit as="span" aria-hidden="true" top={394.7} x={COUNTDOWN_GRID.colons[index - 1]} size={120} lh={1}
                className="pl-g font-bold">
                :
              </Fit>
            )}
            <Fit as="span" top={531} x={COUNTDOWN_GRID.labels[index]} size={30} lh={1.2} track={0.075}
              className="pl-g font-medium uppercase">
              {label}
            </Fit>
          </span>
        ))}
      </div>
    </Art>
  )
}

/* -------- celebrations -------- */

const CELEBRATION_SLOTS = [
  { top: 849, x: 570.5, size: 122.8, day: 857, dx: 195.5, sub: 1007, sx: 589.5 },
  { top: 1158, x: 570, size: 122.8, day: 1161, dx: 190, sub: 1321, sx: 590 },
  { top: 1464, x: 570, size: 129.9, day: 1468, dx: 195, sub: 1630, sx: 590 },
]

/* Celebration card text, in 1080-grid design units. `unit(n)` resolves to
 * n/1080 of the column width, so at a 480px column one unit is ~0.44px.
 *
 * The source design uses 23.9 for the subtitle and 35.73 for the weekday and
 * month, which render at ~10.6px and ~15.9px — below comfortable reading size
 * for tracked uppercase text. These are raised on purpose, and are the one
 * place Pearl's card typography departs from the source. Tune here: the date
 * chip is top-anchored, so growing it extends downward into the gap between
 * cards (slots sit ~300 units apart, the chip is ~206 tall). */
const CARD_SUBTITLE = 31
const CARD_DATE_LABEL = 39

/* Each card is split in two: the date sits on the left, the event details on
 * the right. Detail text must never cross into the left half.
 *
 * `CARD_DIVIDER` is that boundary on the 1080 grid, measured from the artwork:
 * `celebrations.webp` has a sharp vertical rule at x = 309-313 in all three
 * cards, with a soft halo out to ~323. 340 clears the halo with a visible gap
 * rather than hugging it. Since the text is centred at ~570, every unit added
 * here costs two units of text width — but the card titles measure well inside
 * their cap at full size, so the clearance is effectively free. Title and subtitle are centred at ~570 and ~590,
 * and since they are centre-aligned, capping their width at twice the distance
 * to the divider keeps the left edge right of it.
 *
 * Card text is ALWAYS one line — never wrapped. Containment comes from the size
 * instead: `useFitSize` loads the real font, measures the real string on a
 * canvas and returns a size that fits the right half on a single line. All
 * three titles share one measured size so the cards stay consistent.
 *
 * Do not add a width box here to "help" — a width makes the text wrap, which is
 * not allowed. The measurement is the guarantee.
 *
 * `shrinkToFit`'s per-character estimate is only a pre-load fallback, and its
 * default 0.42 factor badly under-predicts a script face like Imperial Script,
 * which is why titles spilled left before. Titles pass factor 0.62 so the first
 * paint errs small until measurement takes over. */
const CARD_DIVIDER = 340

/** Right edge of the usable text area — the card's curved inner edge, not the
 * leaf. The ginkgo leaf's pale wash begins as early as x = 640 at the title
 * rows, yet the source still renders a full-size title centred on 570, which
 * necessarily crosses it. So the leaf is decoration that text sits over, not a
 * boundary; treating it as one shrank titles far more than the design intends.
 * The card is a rounded pill ending near 1025, so 960 keeps text inside the
 * curve with room to spare. */
const CARD_RIGHT_BOUND = 960

/** Width a centre-aligned line may occupy while clearing the separator on its
 * left and the ginkgo leaf on its right. Bounded on both sides so the line
 * stays centred on its anchor as it shrinks rather than drifting. */
function cardTextRoom(centre: number) {
  return 2 * Math.min(centre - CARD_DIVIDER, CARD_RIGHT_BOUND - centre)
}


const CARD_TITLE_ROOM = cardTextRoom(570)
const CARD_SUBTITLE_ROOM = cardTextRoom(589.5)

function Celebrations({ data }: { data: PearlFields }) {
  const ref = useRef<HTMLDivElement>(null)
  const titles = PEARL_EVENTS.map(event => txt(evField(data, event, 'title')))
  const subtitles = PEARL_EVENTS.map(event => txt(evField(data, event, 'subtitle')))
  // One shared size per row, measured against the widest of the three.
  const titleSize = useFitSize(ref, '.pl-card-title', titles, 122.8, CARD_TITLE_ROOM, { factor: 0.62 })
  // `upper` matters: the subtitle carries `pl-e`, which text-transforms to
  // uppercase. Measuring the lowercase string under-reads its real width and
  // the line then overruns the separator.
  const subtitleSize = useFitSize(
    ref, '.pl-card-subtitle', subtitles, CARD_SUBTITLE, CARD_SUBTITLE_ROOM,
    { track: 0.1499, upper: true },
  )

  return (
    <Art section="celebrations" file="celebrations.webp" bg="#faf7f4" className="pl-brown">
      <Fit as="h2" rise="down" top={217} x={531} size={172.7} lh={0.9004} className="pl-script">
        Our<br />Celebrations
      </Fit>
      <Fit top={591} x={530.5} size={26.78} lh={1.4} track={0.25} className="pl-base font-bold uppercase pl-tan">
        Please join us for
      </Fit>
      <div ref={ref}>
      {PEARL_EVENTS.map((event, index) => {
        const slot = CELEBRATION_SLOTS[index]
        const date = parseDate(data[event.date] as string)
        const title = txt(evField(data, event, 'title'))
        return (
          <div key={event.key}>
            {date && (
              <p
                data-rise=""
                className="absolute text-center uppercase pl-day"
                style={{ top: unit(slot.day), left: unit(slot.dx), translate: '-50% 0' }}
              >
                <span className="block pl-e font-semibold" style={{ fontSize: unit(CARD_DATE_LABEL), lineHeight: 1.4 }}>
                  {date.weekday.slice(0, 3)}
                </span>
                <span className="block pl-n lining-nums" style={{ fontSize: unit(106), lineHeight: 1 }}>
                  {date.day}
                </span>
                <span className="block pl-e font-semibold" style={{ fontSize: unit(CARD_DATE_LABEL), lineHeight: 1.4004 }}>
                  {date.month.slice(0, 3)}
                </span>
              </p>
            )}
            <Fit
              as="h3"
              rise="down"
              top={centredTop(slot.top, slot.size, titleSize, 0.9004)}
              x={slot.x}
              size={titleSize}
              lh={0.9004}
              className="pl-script pl-card-title"
              field={`celebrations.${event.key}-title`}
              label={`Celebrations · ${event.key} title`}
            >
              {title}
            </Fit>
            <Fit
              top={centredTop(slot.sub, CARD_SUBTITLE, subtitleSize, 1.4)}
              x={slot.sx}
              size={subtitleSize}
              lh={1.4}
              track={0.1499}
              className="pl-e font-semibold pl-tagline pl-card-subtitle"
              field={`celebrations.${event.key}-subtitle`}
              label={`Celebrations · ${event.key} subtitle`}
            >
              {txt(evField(data, event, 'subtitle'))}
            </Fit>
          </div>
        )
      })}
      </div>
    </Art>
  )
}

/* -------- one ceremony -------- */

const DETAIL_SHIFT = 4
const DETAIL_TRACK = -0.07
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

function Ceremony({ event, data }: { event: PearlEvent; data: PearlFields }) {
  const date = parseDate(data[event.date] as string)
  const title = txt(evField(data, event, 'title'))
  const maps = flag(data, 'show_map') ? httpsOnly(evField(data, event, 'maps_url')) : undefined
  const notes = txt(evField(data, event, 'notes'))
  const address = txt(evField(data, event, 'address'))
  const line = (size: number, track: number, top: number, left: number): CSSProperties => ({
    top: unit(top + DETAIL_SHIFT),
    left: unit(left),
    fontSize: unit(size),
    lineHeight: 1,
    letterSpacing: `${track + DETAIL_TRACK}em`,
  })

  return (
    <Art
      section={event.key}
      file="event.webp"
      className="pl-detail flex flex-col"
      style={{
        paddingTop: unit(1257 + DETAIL_SHIFT - 1 - 44.85 * 0.2 / 2),
        paddingBottom: unit(203),
        paddingLeft: unit(390),
        paddingRight: unit(110),
      }}
    >
      <span aria-hidden="true" className="pl-tile" style={{ top: unit(1920) }} />
      <Fit
        as="h2"
        rise="down"
        top={335}
        x={531}
        size={shrinkToFit(title, 200, 900, 0.42)}
        lh={1}
        className="pl-script pl-title pl-gilt"
        field={`${event.key}.title`}
        label={`${event.key} · title`}
      >
        {title}
      </Fit>
      {date && (
        <p data-rise="" className="absolute whitespace-nowrap pl-d" style={line(44.85, 0.1499, 795, 392)}>
          {date.weekday}
        </p>
      )}
      {date && (
        <p data-rise="" className="absolute whitespace-nowrap pl-d" style={line(48.59, 0.1499, 866, 389)}>
          {`${date.day} ${date.month} ${date.year}`}
        </p>
      )}
      <p data-rise="" className="absolute whitespace-nowrap pl-d" style={line(48.59, 0.1499, 1064, 393)}>
        {formatClock(evField(data, event, 'time'))}
      </p>
      <div data-rise="" className="text-left">
        <Text
          as="p"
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
        {notes && (
          <Text
            as="p"
            field={`${event.key}.notes`}
            label={`${event.key} · notes`}
            className="font-serif font-medium italic whitespace-pre-line break-words"
            style={{ fontSize: unit(36), lineHeight: 1.45, marginTop: unit(44) }}
          >
            {notes}
          </Text>
        )}
      </div>
      <div className="flex-1" style={{ minHeight: unit(60) }} />
      <div className="flex flex-col items-center" style={{ marginLeft: unit(-224), width: unit(781) }}>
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

/* -------- guest information -------- */

type Rows = readonly [number, number]

const BANDS: Record<'head' | 'dress' | 'adults' | 'gifts' | 'foot', Rows> = {
  head: [0, 560],
  dress: [560, 1000],
  adults: [1000, 1400],
  gifts: [1400, 1840],
  foot: [1840, 1920],
}

const EXTRA_INFO: [keyof PearlFields, string][] = [
  ['info_accommodation', 'Accommodation'],
  ['info_transport', 'Parking and transport'],
  ['info_photography', 'Photography'],
  ['info_contact', 'Contact'],
]

/** A vertical slice of the guest artwork, so each card keeps its own backdrop. */
function Band({ rows, children }: { rows: Rows; children?: ReactNode }) {
  const [from, to] = rows
  return (
    <div className="relative overflow-hidden" style={{ height: unit(to - from) }}>
      <img
        src={art('guests.webp')}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        width="1080"
        height="1920"
        className="pl-art"
        style={{ top: unit(-from) }}
      />
      {children}
    </div>
  )
}

const BODY = { size: 37.3335, lh: 1.4, track: 0.035 }
const BODY_LEAD = (BODY.lh - 1.15) * BODY.size / 2

type GuestCardSpec = { rows: Rows; titleTop: number; top: number; w: number; sample: number }

const CARDS: Record<'adults' | 'gifts', GuestCardSpec> = {
  adults: { rows: BANDS.adults, titleTop: 27.3, top: 218.7 - BODY_LEAD, w: 980, sample: 70 },
  gifts: { rows: BANDS.gifts, titleTop: 21.7, top: 213.3 - BODY_LEAD, w: 980, sample: 138 },
}

function GuestCard({ card, title, sample = card.sample, field, children }: {
  card: GuestCardSpec
  title: string
  sample?: number
  field?: string
  children: string
}) {
  return (
    <Band rows={card.rows}>
      <Fit as="h3" rise="down" top={card.titleTop} size={shrinkToFit(title, 104.129, 620, 0.42)} lh={1} track={-0.0298}
        className="pl-script" style={{ paddingLeft: 0 }}>
        {title}
      </Fit>
      <Fit
        top={card.top}
        w={card.w}
        size={sampleFit(children, BODY.size, sample)}
        lh={BODY.lh}
        track={BODY.track}
        className="pl-base pl-guest-body whitespace-pre-line break-words"
        style={{ textWrap: 'wrap' }}
        field={field}
        label={field ? `Guests · ${title}` : undefined}
      >
        {children}
      </Fit>
    </Band>
  )
}

function Guests({ data }: { data: PearlFields }) {
  const codes = PEARL_EVENTS
    .map(event => [txt(evField(data, event, 'title')), txt(evField(data, event, 'dress_code'))])
    .filter(([, code]) => code)
  const adults = txt(data.adults_only)
  const gifts = txt(data.gifts)
  const extras = EXTRA_INFO.filter(([key]) => txt(data[key]))
  if (!codes.length && !adults && !gifts && !extras.length) return null
  const heading = withDefault(data, 'guest_title', 'Guest Information')

  return (
    <InvitationSection
      as="section"
      data-invite-section="guests"
      className="cd-fit relative isolate pl-guest"
      style={{ backgroundColor: '#fff' }}
    >
      <Band rows={BANDS.head}>
        <Fit as="h2" rise="down" top={210.3} size={shrinkToFit(heading, 164.21, 17 * 0.42 * 164.21, 0.42)} lh={1}
          track={-0.0298} className="pl-script" style={{ paddingLeft: 0 }}
          field="guests.title" label="Guests · title">
          {heading}
        </Fit>
      </Band>

      {codes.length > 0 && (
        <Band rows={BANDS.dress}>
          <Fit as="h3" rise="down" top={24.5} size={104.129} lh={1} track={-0.0298} className="pl-script"
            style={{ paddingLeft: 0 }}>
            Dress Code
          </Fit>
          <div
            data-rise=""
            className="absolute text-center pl-base pl-guest-body"
            style={{
              top: unit(215.6 - BODY_LEAD),
              left: unit(540),
              translate: '-50% 0',
              width: unit(1000),
              lineHeight: BODY.lh,
              letterSpacing: `${BODY.track}em`,
              paddingLeft: `${BODY.track}em`,
            }}
          >
            {codes.map(([title, code]) => (
              <p key={title} className="whitespace-nowrap"
                style={{ fontSize: unit(shrinkToFit(`${title} — ${code}`, BODY.size, 990, 0.53)) }}>
                <i>{title}</i> — {code}
              </p>
            ))}
          </div>
        </Band>
      )}

      {adults && <GuestCard card={CARDS.adults} title="Adults Only" field="guests.adults">{adults}</GuestCard>}
      {gifts && <GuestCard card={CARDS.gifts} title="Gifts" field="guests.gifts">{gifts}</GuestCard>}
      {extras.map(([key, title], index) => (
        <GuestCard key={key} card={index % 2 ? CARDS.gifts : CARDS.adults} title={title} sample={90}
          field={`guests.${key}`}>
          {txt(data[key])}
        </GuestCard>
      ))}
      <Band rows={BANDS.foot} />
    </InvitationSection>
  )
}

/* -------- verse -------- */

function Verse({ data }: { data: PearlFields }) {
  const arabic = txt(data.quran_arabic)
  const translation = txt(data.quran_translation)
  const reference = txt(data.quran_reference)
  if ((!arabic && !translation) || !flag(data, 'show_verse')) return null

  const arabicScale = 0.845
  const dividerTop = 683
  const topPad = 366.9 - lead(74.168, 1.93)
  const translationTop = 875.4 - lead(47.496, 1.9)
  const referenceTop = 1301 - lead(32.969, 1.4)

  return (
    <Art
      section="verse"
      file="verse.webp"
      h={1530}
      bg="#dccbbd"
      className="pl-brown flex flex-col items-center text-center"
      style={{
        paddingTop: unit(topPad),
        paddingBottom: unit(60),
        paddingInline: unit(30),
        ...(arabic && translation ? {} : { justifyContent: 'center' }),
      }}
    >
      {arabic && (
        <Text
          as="p"
          data-rise="down"
          dir="rtl"
          lang="ar"
          className="pl-a"
          field="verse.arabic"
          label="Verse · Arabic"
          style={{ fontSize: unit(74.168 * arabicScale), lineHeight: 1.93 / arabicScale, width: unit(1000) }}
        >
          {`"${arabic}"`}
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
        style={{
          width: unit(1020),
          marginTop: unit(arabic ? dividerTop - topPad - 2 * 74.168 * 1.93 : 0),
        }}
      />
      {translation && (
        <Text
          as="p"
          data-rise=""
          className="italic pl-base"
          field="verse.translation"
          label="Verse · translation"
          style={{
            fontSize: unit(47.496),
            lineHeight: 1.9,
            letterSpacing: '0.01em',
            marginTop: unit(translationTop - (dividerTop + 116)),
            width: unit(935.8),
          }}
        >
          {`"${translation}"`}
        </Text>
      )}
      {reference && (
        <Text
          as="p"
          data-rise=""
          className="pl-base font-bold uppercase"
          field="verse.reference"
          label="Verse · reference"
          style={{
            fontSize: unit(32.969),
            lineHeight: 1.4,
            marginTop: unit(referenceTop - (translationTop + 4 * 47.496 * 1.9)),
            letterSpacing: '0.34em',
            paddingLeft: '0.34em',
            marginLeft: unit(60),
          }}
        >
          {reference}
        </Text>
      )}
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
  const ref = useRef<HTMLDivElement>(null)
  const marks = initials(data)
  const [brideFit, groomFit] = useMonogramFit(ref, 'closing', marks)
  const coupleSize = Math.min(
    141.4,
    856 / ((txt(data.bride_name) + txt(data.groom_name)).length * 0.44 + 1.25),
  )

  return (
    <Art as="footer" section="footer" file="closing.webp" bg="#526f83" className="pl-ivory">
      <div ref={ref} aria-hidden="true">
        <Fit rise="down" {...anchorStyle(INK_ANCHORS.closing[0], brideFit)} className="pl-mono pl-close-initial">
          {marks[0]}
        </Fit>
        <Fit rise="down" {...anchorStyle(INK_ANCHORS.closing[1], groomFit)} className="pl-mono pl-close-initial">
          {marks[1]}
        </Fit>
      </div>
      {txt(data.closing_line) && (
        <Fit top={830 - lead(33.98, 1.4)} x={538.5} size={33.98} lh={1.4} track={0.287}
          className="pl-base uppercase pl-mist" field="footer.closing" label="Closing · line">
          {txt(data.closing_line)}
        </Fit>
      )}
      <Fit top={1004 - lead(141.4, 1.472) + (141.4 - coupleSize) / 2} x={537} size={coupleSize} lh={1.472}
        className="pl-script">
        {txt(data.bride_name)} <span className="pl-g pl-close-amp">&amp;</span> {txt(data.groom_name)}
      </Fit>
      <Fit top={1004 + 141.4 * 1.472 - lead(35.38, 1.472) - 11} x={537} size={35.38} lh={1.472} track={0.313}
        className="pl-base uppercase">
        {dateRange(data)}
      </Fit>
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
          {!coverOpen && (
            <Cover
              data={data}
              open={open}
              onOpen={() => setOpen(true)}
              onNearEnd={() => setTextIn(true)}
              onStart={music.start}
            />
          )}
          <div aria-hidden={!open} style={open ? undefined : { visibility: 'hidden' }}>
            <Hero data={data} tapped={open || textIn} headingLevel={headingLevel} />
            <Wording data={data} />
            <Countdown data={data} />
            <Celebrations data={data} />
            {PEARL_EVENTS.map(event => <Ceremony key={event.key} event={event} data={data} />)}
            {flag(data, 'show_guests') && <Guests data={data} />}
            <Verse data={data} />
            <Respond rsvpHref="#rsvp" onRsvp={openReply} />
            <PearlRsvp data={data} target={rsvpTarget} open={replyOpen} />
            <Closing data={data} />
          </div>
        </div>
      </div>
    </InvitationLayoutProvider>
  )
}

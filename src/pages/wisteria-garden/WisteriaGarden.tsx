import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { InvitationData } from '../../invitations/model'
import { companyWhatsAppURL, displayName } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import { EditableText, InvitationLayoutProvider } from '../../invitations/components/EditableText'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import DesignedByFooter from '../../invitations/components/DesignedByFooter'
import WkDoors from '../wisteria-kit/WkDoors'
import { GlassSeal, GlassWindow } from '../wisteria-kit/glassArt'
import WkHangingClock from '../wisteria-kit/WkHangingClock'
import WkScratch from '../wisteria-kit/WkScratch'
import WkPour from '../wisteria-kit/WkPour'
import WkRsvp from '../wisteria-kit/WkRsvp'
import WkFlorets from '../wisteria-kit/WkFlorets'
import { requestTiltPermission, useWkMotion } from '../wisteria-kit/useWkMotion'
import {
  WISTERIA_GARDEN_SAMPLE,
  wgDayMonthYear,
  wgDotDate,
  wgEvents,
  wgIconFor,
  wgLongDate,
  wgTargetEpoch,
} from './wisteriaGardenData'
import '../wisteria-kit/wisteriaKit.css'
import './WisteriaGarden.css'

const A = '/templates/wisteria-garden'

const SWATCHES = [
  { color: '#B8A4D0', name: 'Soft lilac' },
  { color: '#6E568C', name: 'Wisteria' },
  { color: '#7D927A', name: 'Garden sage' },
  { color: '#EFE6D6', name: 'Ivory' },
  { color: '#C9A266', name: 'Champagne' },
]

const shine = (src: string) => ({ '--wk-mask': `url(${src})` }) as CSSProperties

function Heading({ textId, label, children }: { textId: string; label: string; children: string }) {
  return (
    <div className="wk-h2-wrap">
      <img src={`${A}/flourish.webp`} alt="" aria-hidden="true" />
      <EditableText as="h2" textId={textId} label={label} className="wk-h2">
        {children}
      </EditableText>
      <img src={`${A}/flourish.webp`} alt="" aria-hidden="true" />
    </div>
  )
}

export default function WisteriaGarden({
  details,
  rsvpTarget,
}: {
  details?: InvitationData
  rsvpTarget?: RsvpTarget
}) {
  const data = details ?? WISTERIA_GARDEN_SAMPLE
  const [opened, setOpened] = useState(false)
  const [doorsMounted, setDoorsMounted] = useState(true)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const groom = displayName(data.groom)
  const bride = displayName(data.bride)
  const first = data.brideFirst ? bride : groom
  const second = data.brideFirst ? groom : bride
  const firstFamily = (data.brideFirst ? data.brideFamily : data.groomFamily)?.trim()
  const secondFamily = (data.brideFirst ? data.groomFamily : data.brideFamily)?.trim()
  const hasFamilies = Boolean(firstFamily || secondFamily)

  const events = useMemo(() => wgEvents(data), [data])
  const targetEpoch = useMemo(() => wgTargetEpoch(data), [data])
  const coupleTitle = `${first} & ${second}`
  const monoA = first.trim().charAt(0).toUpperCase() || 'A'
  const monoB = second.trim().charAt(0).toUpperCase() || 'M'
  const primaryDate = events[0]?.date || data.date
  const dateParts = wgDayMonthYear(primaryDate)
  const hasMusic = Boolean(data.music?.trim())
  const waUrl = companyWhatsAppURL(data.companyPhone)

  useWkMotion(rootRef, opened)

  useEffect(() => {
    if (!doorsMounted) return
    const prevHtml = document.documentElement.style.overflow
    const prevBody = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prevHtml
      document.body.style.overflow = prevBody
    }
  }, [doorsMounted])

  const openInvitation = () => {
    if (opened) return
    requestTiltPermission()
    setOpened(true)
    if (hasMusic && audioRef.current) {
      audioRef.current.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false))
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(() => setDoorsMounted(false), reduced ? 80 : 2500)
  }

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().then(() => setMusicPlaying(true)).catch(() => {})
    else {
      audio.pause()
      setMusicPlaying(false)
    }
  }

  return (
    <InvitationLayoutProvider layout={data.textOverrides}>
      <div className="wisteria-garden wk" ref={rootRef}>
        {hasMusic && (
          <audio
            ref={audioRef}
            src={data.music}
            loop
            preload="none"
            onPlay={() => setMusicPlaying(true)}
            onPause={() => setMusicPlaying(false)}
          />
        )}

        {doorsMounted && (
          <WkDoors
            theme="garden"
            monoA={monoA}
            monoB={monoB}
            opened={opened}
            onOpen={openInvitation}
            ariaLabel="Open wedding invitation"
            hint="Tap to open"
            soundHint={hasMusic ? 'Best enjoyed with sound on' : undefined}
          />
        )}

        {opened && <WkFlorets shape="floret" />}

        {hasMusic && opened && (
          <button
            type="button"
            className={`wk-music${musicPlaying ? ' is-playing' : ''}`}
            onClick={toggleMusic}
            aria-label={musicPlaying ? 'Pause music' : 'Play music'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M9 18V5l11-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="17" cy="16" r="3" />
            </svg>
          </button>
        )}

        <main className="wk-column">
          {/* Lit stained-glass window */}
          <InvitationSection data-invite-section="opening" className="wk-hero">
            <div className="wk-hero-tilt" aria-hidden="true">
              <GlassWindow theme="garden" className="wk-hero-art" />
              <div className="wk-hero-rays" />
              <div className="wk-hero-light" />
              <div className="wk-hero-sweep" />
            </div>
            <div className="wk-hero-copy">
              <EditableText as="p" textId="t31.opening.kicker" label="Kicker · opening" className="wk-hero-kicker" data-wk-hero="">
                The Wedding Celebration of
              </EditableText>
              <div className="wk-hero-names" data-wk-hero="">
                <EditableText as="h1" textId="t31.opening.groom" label="First name · opening" className="wk-hero-name">
                  {first}
                </EditableText>
                <EditableText as="span" textId="t31.opening.separator" label="Ampersand · opening" className="wk-hero-amp">
                  &amp;
                </EditableText>
                <EditableText as="h1" textId="t31.opening.bride" label="Second name · opening" className="wk-hero-name">
                  {second}
                </EditableText>
              </div>
              <EditableText as="p" textId="t31.opening.date" label="Date · opening" className="wk-hero-date" data-wk-hero="">
                {wgDotDate(primaryDate)}
              </EditableText>
              {data.venue?.trim() && (
                <EditableText as="p" textId="t31.opening.venue" label="Venue · opening" className="wk-hero-venue" data-wk-hero="">
                  {data.venue}
                </EditableText>
              )}
            </div>
            <div className="wk-scroll-cue" aria-hidden="true">
              <span>Scroll</span>
              <i />
            </div>
          </InvitationSection>

          {/* Hanging pocket watch */}
          <InvitationSection data-invite-section="countdown" className="wk-section wk-countdown">
            <img className="wk-vine wk-vine-top" src={`${A}/vine.webp`} alt="" aria-hidden="true" />
            <WkHangingClock
              src={`${A}/watch.webp`}
              aspect={1214 / 450}
              dial={{ left: 25.9, top: 68.04, size: 47.8 }}
              targetEpoch={targetEpoch}
              labelDate={wgLongDate(primaryDate)}
              doneText="Today we celebrate"
              variant="garden"
            />
            <div className="wk-countdown-copy" data-wk-reveal="">
              <EditableText as="p" textId="t31.countdown.eyebrow" label="Eyebrow · countdown" className="wk-eyebrow">
                Counting Down the Moments
              </EditableText>
              <Heading textId="t31.countdown.heading" label="Heading · countdown">
                Until We Celebrate
              </Heading>
            </div>
          </InvitationSection>

          {/* Arched band · scratch oval */}
          <InvitationSection data-invite-section="scratch" className="wk-section wk-band">
            <div data-wk-group="">
              <EditableText as="p" textId="t31.scratch.eyebrow" label="Eyebrow · scratch" className="wk-eyebrow">
                Save the Date
              </EditableText>
              <EditableText as="h2" textId="t31.scratch.heading" label="Heading · scratch" className="wk-h2">
                A Day Written in Bloom
              </EditableText>
              <EditableText as="p" textId="t31.scratch.sub" label="Subtitle · scratch" className="wk-lead">
                Having you with us means the world. Reveal our celebration date below.
              </EditableText>
            </div>
            <div data-wk-reveal="">
              <WkScratch
                frame={`${A}/oval.webp`}
                aspect={1023 / 760}
                opening={{ left: 24.6, top: 18, width: 49.9, height: 60, radius: '50%' }}
                foil={['#CDBDE2', '#E9DFF2', '#B9A2D2', '#E2CFA8', '#BFA6D6']}
                ink="#3B2A4A"
                pattern="floral"
                prompt="Scratch here"
                promptSub="Our wedding date"
                buttonLabel="Tap to reveal the date"
                burstColors={['#8B6FAF', '#C3B0DB', '#F2EAF8', '#D9B56C', '#8FA68B']}
                weekday={dateParts.weekday}
                day={dateParts.day}
                monthYear={dateParts.monthYear}
              />
            </div>
          </InvitationSection>

          {/* Welcome · parrots carrying wisteria */}
          <InvitationSection data-invite-section="welcome" className="wk-section wk-welcome">
            <div className="wk-ornament wk-ornament-l" data-wk-depth="0.1" aria-hidden="true">
              <img className="wk-float" src={`${A}/parrot-left.webp`} alt="" />
            </div>
            <div className="wk-ornament wk-ornament-r" data-wk-depth="0.16" aria-hidden="true">
              <img className="wk-float wk-float-late" src={`${A}/parrot-right.webp`} alt="" />
            </div>
            <div className="wk-medallion" data-wk-reveal="" aria-hidden="true">
              <GlassSeal theme="garden" />
              <span className="wk-medallion-mono">
                {monoA}&thinsp;&amp;&thinsp;{monoB}
              </span>
            </div>
            <div data-wk-group="">
              <EditableText as="p" textId="t31.welcome.eyebrow" label="Eyebrow · welcome" className="wk-eyebrow">
                With Joy &amp; Blessings
              </EditableText>
              {hasFamilies ? (
                <div className="wk-families">
                  <div>
                    <EditableText as="h3" textId="t31.welcome.first" label="First name · welcome" className="wk-family-name">
                      {first}
                    </EditableText>
                    {firstFamily && (
                      <EditableText as="p" textId="t31.welcome.firstFamily" label="First family · welcome" className="wk-family-lines">
                        {firstFamily}
                      </EditableText>
                    )}
                  </div>
                  <span className="wk-family-amp" aria-hidden="true">
                    &amp;
                  </span>
                  <div>
                    <EditableText as="h3" textId="t31.welcome.second" label="Second name · welcome" className="wk-family-name">
                      {second}
                    </EditableText>
                    {secondFamily && (
                      <EditableText as="p" textId="t31.welcome.secondFamily" label="Second family · welcome" className="wk-family-lines">
                        {secondFamily}
                      </EditableText>
                    )}
                  </div>
                </div>
              ) : (
                <EditableText as="h3" textId="t31.welcome.couple" label="Couple · welcome" className="wk-family-name">
                  {coupleTitle}
                </EditableText>
              )}
              {data.message?.trim() && (
                <EditableText as="p" textId="t31.welcome.message" label="Message · welcome" className="wk-message">
                  {data.message}
                </EditableText>
              )}
            </div>
            <img className="wk-vine wk-vine-end" src={`${A}/vine.webp`} alt="" aria-hidden="true" />
          </InvitationSection>

          {/* Programme · kalash pour through stained-glass arches */}
          <InvitationSection data-invite-section="celebrations" className="wk-section wk-programme">
            <div data-wk-group="">
              <EditableText as="p" textId="t31.celebrations.eyebrow" label="Eyebrow · celebrations" className="wk-eyebrow">
                The Celebrations
              </EditableText>
              <Heading textId="t31.celebrations.heading" label="Heading · celebrations">
                Order of Festivities
              </Heading>
            </div>
            <WkPour
              tid="t31"
              events={events}
              vessel={`${A}/kalash.webp`}
              spout={{ x: 0.86, y: 0.3 }}
              vesselWidth={112}
              vesselAspect={513 / 420}
              crest={{ src: `${A}/crest.webp`, aspect: 490 / 900, cy: 57.4, size: 27.8 }}
              swag={`${A}/swag.webp`}
              iconFor={wgIconFor}
              formatDate={wgLongDate}
              offset={data.offset || '+05:30'}
              coupleTitle={coupleTitle}
            />
          </InvitationSection>

          {data.dressCode?.trim() && (
            <InvitationSection data-invite-section="dresscode" className="wk-section wk-soft">
              <div data-wk-group="">
                <EditableText as="p" textId="t31.dresscode.eyebrow" label="Eyebrow · dress code" className="wk-eyebrow">
                  Attire &amp; Palette
                </EditableText>
                <Heading textId="t31.dresscode.heading" label="Heading · dress code">
                  Dress Code
                </Heading>
                <div className="wk-swatches" aria-label="Suggested garden palette">
                  {SWATCHES.map((s, i) => (
                    <span
                      key={s.name}
                      className="wk-swatch"
                      title={s.name}
                      style={{ backgroundColor: s.color, '--i': i } as CSSProperties}
                    />
                  ))}
                </div>
                <EditableText as="p" textId="t31.dresscode.body" label="Details · dress code" className="wk-lead">
                  {data.dressCode}
                </EditableText>
              </div>
            </InvitationSection>
          )}

          {data.giftNote?.trim() && (
            <InvitationSection data-invite-section="gifts" className="wk-section">
              <div className="wk-gift" data-wk-reveal="" aria-hidden="true">
                <span className="wk-shine wk-float" style={shine(`${A}/potli.webp`)}>
                  <img src={`${A}/potli.webp`} alt="" />
                </span>
              </div>
              <div data-wk-group="">
                <EditableText as="p" textId="t31.gifts.eyebrow" label="Eyebrow · gifts" className="wk-eyebrow">
                  Blessings
                </EditableText>
                <Heading textId="t31.gifts.heading" label="Heading · gifts">
                  A Note on Gifts
                </Heading>
                <EditableText as="p" textId="t31.gifts.body" label="Details · gifts" className="wk-lead">
                  {data.giftNote}
                </EditableText>
              </div>
            </InvitationSection>
          )}

          <InvitationSection data-invite-section="reply" id="rsvp" className="wk-section wk-rsvp-band">
            <img className="wk-valance" src={`${A}/valance.webp`} alt="" aria-hidden="true" />
            <div data-wk-reveal="">
              <WkRsvp
                tid="t31"
                rsvpTarget={rsvpTarget}
                envelope={`${A}/envelope.webp`}
                eyebrow="Kindly Respond"
                heading="Will You Join Us?"
                sub="We would be delighted to celebrate with you. Please share your response below."
                namePlaceholder="e.g. Rohan & Priya Sharma"
                notePlaceholder="Send your blessings or warm wishes…"
                yesThanks="Your presence is warmly noted. We cannot wait to celebrate together."
                noThanks="Thank you for letting us know. You will be missed on our special day."
              />
            </div>
            <img className="wk-valance wk-valance-bottom" src={`${A}/valance.webp`} alt="" aria-hidden="true" />
          </InvitationSection>

          <InvitationSection data-invite-section="closing" className="wk-section wk-closing">
            <img className="wk-roundel" src={`${A}/roundel.webp`} alt="" aria-hidden="true" />
            <div data-wk-group="">
              <EditableText as="p" textId="t31.closing.note" label="Closing note" className="wk-lead">
                We look forward to celebrating under the wisteria with you.
              </EditableText>
              <EditableText as="p" textId="t31.closing.names" label="Couple names · closing" className="wk-closing-names">
                {coupleTitle}
              </EditableText>
              <p className="wk-closing-date">{wgDotDate(primaryDate)}</p>
              {waUrl && (
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="wk-wa">
                  {data.companyName ? `Contact ${data.companyName} on WhatsApp` : 'Message on WhatsApp'}
                </a>
              )}
            </div>
          </InvitationSection>

          <DesignedByFooter />
        </main>
      </div>
    </InvitationLayoutProvider>
  )
}

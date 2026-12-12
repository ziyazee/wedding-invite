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
  WISTERIA_NIKAH_SAMPLE,
  WN_BISMILLAH,
  WN_DUA_AR,
  WN_DUA_EN,
  WN_SURAH_AR,
  WN_SURAH_EN,
  WN_SURAH_REF,
  wnDateParts,
  wnDotDate,
  wnEvents,
  wnIconFor,
  wnInitials,
  wnLongDate,
  wnTargetEpoch,
} from './wisteriaNikahData'
import '../wisteria-kit/wisteriaKit.css'
import './WisteriaNikah.css'

const A = '/templates/wisteria-nikah'

const SWATCHES = [
  { color: '#2B1F4F', name: 'Twilight indigo' },
  { color: '#B9A3DC', name: 'Silver lilac' },
  { color: '#1F6B52', name: 'Emerald' },
  { color: '#EFE8DA', name: 'Ivory' },
  { color: '#C9A45E', name: 'Antique gold' },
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

export default function WisteriaNikah({
  details,
  rsvpTarget,
}: {
  details?: InvitationData
  rsvpTarget?: RsvpTarget
}) {
  const data = details ?? WISTERIA_NIKAH_SAMPLE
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

  const events = useMemo(() => wnEvents(data), [data])
  const targetEpoch = useMemo(() => wnTargetEpoch(data), [data])
  const coupleTitle = `${first} & ${second}`
  const [monoA, monoB] = wnInitials(first, second)
  const primaryDate = events[0]?.date || data.date
  const dateParts = wnDateParts(primaryDate)
  const hasMusic = Boolean(data.music?.trim())
  const waUrl = companyWhatsAppURL(data.companyPhone)
  const hasDress = Boolean(data.dressCode?.trim())
  const hasGift = Boolean(data.giftNote?.trim())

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
      <div className="wisteria-nikah wk" ref={rootRef}>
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
            theme="nikah"
            monoA={monoA}
            monoB={monoB}
            opened={opened}
            onOpen={openInvitation}
            ariaLabel="Open Nikah invitation"
            hint="Tap to open"
            soundHint={hasMusic ? 'Best enjoyed with sound on' : undefined}
          />
        )}

        {opened && <WkFlorets shape="star" />}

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
          {/* Moonlit stained-glass window */}
          <InvitationSection data-invite-section="opening" className="wk-hero">
            <div className="wk-hero-tilt" aria-hidden="true">
              <GlassWindow theme="nikah" className="wk-hero-art" />
              <div className="wk-hero-rays" />
              <div className="wk-hero-light" />
              <div className="wk-hero-sweep" />
            </div>
            <div className="wk-hero-copy">
              <EditableText
                as="p"
                textId="t32.opening.bismillah"
                label="Bismillah · opening"
                className="wn-arabic wn-bismillah"
                lang="ar"
                dir="rtl"
                data-wk-hero=""
              >
                {WN_BISMILLAH}
              </EditableText>
              <EditableText as="p" textId="t32.opening.kicker" label="Kicker · opening" className="wk-hero-kicker" data-wk-hero="">
                The Nikah Celebration of
              </EditableText>
              <div className="wk-hero-names" data-wk-hero="">
                <EditableText as="h1" textId="t32.opening.groom" label="First name · opening" className="wk-hero-name">
                  {first}
                </EditableText>
                <EditableText as="span" textId="t32.opening.separator" label="Ampersand · opening" className="wk-hero-amp">
                  &amp;
                </EditableText>
                <EditableText as="h1" textId="t32.opening.bride" label="Second name · opening" className="wk-hero-name">
                  {second}
                </EditableText>
              </div>
              <EditableText as="p" textId="t32.opening.date" label="Date · opening" className="wk-hero-date" data-wk-hero="">
                {wnDotDate(primaryDate)}
              </EditableText>
              {data.venue?.trim() && (
                <EditableText as="p" textId="t32.opening.venue" label="Venue · opening" className="wk-hero-venue" data-wk-hero="">
                  {data.venue}
                </EditableText>
              )}
            </div>
            <div className="wk-scroll-cue" aria-hidden="true">
              <span>Scroll</span>
              <i />
            </div>
          </InvitationSection>

          {/* Hanging brass astrolabe */}
          <InvitationSection data-invite-section="countdown" className="wk-section wk-countdown">
            <img className="wk-vine wk-vine-top" src={`${A}/vine.webp`} alt="" aria-hidden="true" />
            <WkHangingClock
              src={`${A}/astrolabe.webp`}
              aspect={1224 / 453}
              dial={{ left: 24.6, top: 62.55, size: 50 }}
              targetEpoch={targetEpoch}
              labelDate={wnLongDate(primaryDate)}
              doneText="Today, in sha Allah"
              variant="nikah"
            />
            <div className="wk-countdown-copy" data-wk-reveal="">
              <EditableText as="p" textId="t32.countdown.eyebrow" label="Eyebrow · countdown" className="wk-eyebrow">
                Counting Down the Moments
              </EditableText>
              <Heading textId="t32.countdown.heading" label="Heading · countdown">
                Until the Nikah
              </Heading>
            </div>
          </InvitationSection>

          {/* Arched band · scratch inside the ogee frame */}
          <InvitationSection data-invite-section="scratch" className="wk-section wk-band">
            <div data-wk-group="">
              <EditableText as="p" textId="t32.scratch.eyebrow" label="Eyebrow · scratch" className="wk-eyebrow">
                Save the Date
              </EditableText>
              <EditableText as="h2" textId="t32.scratch.heading" label="Heading · scratch" className="wk-h2">
                Reveal Our Blessed Day
              </EditableText>
            </div>
            <div data-wk-reveal="">
              <WkScratch
                frame={`${A}/ogee.webp`}
                aspect={1150 / 678}
                opening={{ left: 22.9, top: 17.6, width: 53.9, height: 67.6, radius: '50% 50% 50% 50% / 26% 26% 16% 16%' }}
                foil={['#B8A6DA', '#E4DCF2', '#9F8BC8', '#D8C08A', '#AE9AD4']}
                ink="#1C1538"
                pattern="star"
                prompt="Scratch here"
                promptSub="Our Nikah date"
                buttonLabel="Tap to reveal the date"
                burstColors={['#D8B46A', '#B9A3DC', '#F4EEDC', '#2E8C6A', '#8E79C4']}
                weekday={dateParts.weekday}
                day={dateParts.day}
                monthYear={dateParts.monthYear}
              />
            </div>
          </InvitationSection>

          {/* Surah Ar-Rum & families, hanging crescents */}
          <InvitationSection data-invite-section="welcome" className="wk-section wk-welcome">
            <div className="wk-ornament wk-ornament-l" aria-hidden="true">
              <img className="wk-sway" src={`${A}/crescent-left.webp`} alt="" />
            </div>
            <div className="wk-ornament wk-ornament-r" aria-hidden="true">
              <img className="wk-sway" src={`${A}/crescent-right.webp`} alt="" />
            </div>
            <div className="wk-medallion" data-wk-reveal="" aria-hidden="true">
              <GlassSeal theme="nikah" />
              <span className="wk-medallion-mono">
                {monoA}&thinsp;&amp;&thinsp;{monoB}
              </span>
            </div>
            <div data-wk-group="">
              <EditableText
                as="p"
                textId="t32.welcome.surahAr"
                label="Surah Ar-Rum (Arabic)"
                className="wn-arabic wn-surah-ar"
                lang="ar"
                dir="rtl"
              >
                {WN_SURAH_AR}
              </EditableText>
              <EditableText as="p" textId="t32.welcome.surahEn" label="Surah Ar-Rum (English)" className="wn-surah-en">
                “{WN_SURAH_EN}”
              </EditableText>
              <p className="wn-surah-ref">{WN_SURAH_REF}</p>
            </div>
            <img className="wk-vine wn-vine-mid" src={`${A}/vine.webp`} alt="" aria-hidden="true" />
            <div data-wk-group="">
              {hasFamilies ? (
                <div className="wk-families">
                  <div>
                    <EditableText as="h3" textId="t32.welcome.first" label="First name · welcome" className="wk-family-name">
                      {first}
                    </EditableText>
                    {firstFamily && (
                      <EditableText as="p" textId="t32.welcome.firstFamily" label="First family · welcome" className="wk-family-lines">
                        {firstFamily}
                      </EditableText>
                    )}
                  </div>
                  <span className="wk-family-amp" aria-hidden="true">
                    &amp;
                  </span>
                  <div>
                    <EditableText as="h3" textId="t32.welcome.second" label="Second name · welcome" className="wk-family-name">
                      {second}
                    </EditableText>
                    {secondFamily && (
                      <EditableText as="p" textId="t32.welcome.secondFamily" label="Second family · welcome" className="wk-family-lines">
                        {secondFamily}
                      </EditableText>
                    )}
                  </div>
                </div>
              ) : (
                <EditableText as="h3" textId="t32.welcome.couple" label="Couple · welcome" className="wk-family-name">
                  {coupleTitle}
                </EditableText>
              )}
              {data.message?.trim() && (
                <EditableText as="p" textId="t32.welcome.message" label="Message · welcome" className="wk-message">
                  {data.message}
                </EditableText>
              )}
            </div>
          </InvitationSection>

          {/* Programme · rosewater sprinkler pour through jaali arches */}
          <InvitationSection data-invite-section="celebrations" className="wk-section wk-programme">
            <div data-wk-group="">
              <EditableText as="p" textId="t32.celebrations.eyebrow" label="Eyebrow · celebrations" className="wk-eyebrow">
                The Celebrations
              </EditableText>
              <Heading textId="t32.celebrations.heading" label="Heading · celebrations">
                Gatherings &amp; Schedule
              </Heading>
            </div>
            <WkPour
              tid="t32"
              events={events}
              vessel={`${A}/gulabdan.webp`}
              spout={{ x: 0.97, y: 0.94 }}
              vesselWidth={124}
              vesselAspect={424 / 460}
              crest={{ src: `${A}/crest.webp`, aspect: 565 / 900, cy: 54.1, size: 27.8 }}
              swag={`${A}/swag.webp`}
              iconFor={wnIconFor}
              formatDate={wnLongDate}
              offset={data.offset || '+05:30'}
              coupleTitle={coupleTitle}
            />
          </InvitationSection>

          {(hasDress || hasGift) && (
            <InvitationSection data-invite-section="notes" className="wk-section wk-soft">
              {hasDress && (
                <div data-wk-group="">
                  <EditableText as="p" textId="t32.dresscode.eyebrow" label="Eyebrow · dress code" className="wk-eyebrow">
                    Attire
                  </EditableText>
                  <Heading textId="t32.dresscode.heading" label="Heading · dress code">
                    Dress Code
                  </Heading>
                  <div className="wk-swatches" aria-label="Suggested palette">
                    {SWATCHES.map((s, i) => (
                      <span
                        key={s.name}
                        className="wk-swatch"
                        title={s.name}
                        style={{ backgroundColor: s.color, '--i': i } as CSSProperties}
                      />
                    ))}
                  </div>
                  <EditableText as="p" textId="t32.dresscode.body" label="Details · dress code" className="wk-lead">
                    {data.dressCode}
                  </EditableText>
                </div>
              )}
              {hasDress && hasGift && <img className="wk-vine wn-vine-mid" src={`${A}/vine.webp`} alt="" aria-hidden="true" />}
              {hasGift && (
                <>
                  <div className="wk-gift" data-wk-reveal="" aria-hidden="true">
                    <span className="wk-shine wk-float" style={shine(`${A}/gift.webp`)}>
                      <img src={`${A}/gift.webp`} alt="" />
                    </span>
                  </div>
                  <div data-wk-group="">
                    <EditableText as="p" textId="t32.gifts.eyebrow" label="Eyebrow · gifts" className="wk-eyebrow">
                      Blessings
                    </EditableText>
                    <Heading textId="t32.gifts.heading" label="Heading · gifts">
                      A Note on Gifts
                    </Heading>
                    <EditableText as="p" textId="t32.gifts.body" label="Details · gifts" className="wk-lead">
                      {data.giftNote}
                    </EditableText>
                  </div>
                </>
              )}
            </InvitationSection>
          )}

          <InvitationSection data-invite-section="dua" className="wk-section wk-band wn-dua">
            <div data-wk-group="">
              <EditableText as="p" textId="t32.dua.arabic" label="Dua (Arabic)" className="wn-arabic wn-dua-ar" lang="ar" dir="rtl">
                {WN_DUA_AR}
              </EditableText>
              <EditableText as="p" textId="t32.dua.english" label="Dua (English)" className="wn-dua-en">
                “{WN_DUA_EN}”
              </EditableText>
            </div>
          </InvitationSection>

          <InvitationSection data-invite-section="reply" id="rsvp" className="wk-section wk-rsvp-band">
            <img className="wk-valance" src={`${A}/valance.webp`} alt="" aria-hidden="true" />
            <div data-wk-reveal="">
              <WkRsvp
                tid="t32"
                rsvpTarget={rsvpTarget}
                envelope={`${A}/envelope.webp`}
                eyebrow="Kindly Respond"
                heading="Will You Join Us?"
                sub="Your presence and duas would honour us. Please share your response below."
                namePlaceholder="e.g. Imran & Sana Khan"
                notePlaceholder="Share your duas and warm wishes…"
                yesThanks="JazakAllah khair. Your presence is warmly noted and we look forward to welcoming you."
                noThanks="JazakAllah khair for letting us know. Please keep us in your duas."
              />
            </div>
            <img className="wk-valance wk-valance-bottom" src={`${A}/valance.webp`} alt="" aria-hidden="true" />
          </InvitationSection>

          <InvitationSection data-invite-section="closing" className="wk-section wk-closing">
            <img className="wk-roundel" src={`${A}/roundel.webp`} alt="" aria-hidden="true" />
            <div data-wk-group="">
              <EditableText as="p" textId="t32.closing.note" label="Closing note" className="wk-lead">
                We humbly request the honour of your duas and presence.
              </EditableText>
              <EditableText as="p" textId="t32.closing.names" label="Couple names · closing" className="wk-closing-names">
                {coupleTitle}
              </EditableText>
              <p className="wk-closing-date">{wnDotDate(primaryDate)}</p>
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

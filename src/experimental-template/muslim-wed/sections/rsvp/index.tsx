/* RSVP — uses the shared useRsvp state; markup and animation are this section's own.
   A sealed envelope on a crystal tray heads a marble reply card. On success a gold wax seal
   presses in and a check draws inside it.
   Animation: the envelope settles out of a soft blur, the card opens from its centre, fields
   focus-pull in one by one; on success the seal scales down onto the card and its check draws. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useRsvp, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import RsvpDivider from './Divider'
import envelopeSrc from '../../assets/generated/rsvp-envelope-header.webp'
import './rsvp.css'

function Rsvp({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.mw-rsvp__envelope', {
        opacity: 0,
        scale: 0.92,
        filter: 'blur(10px)',
        duration: 1.4,
        ease: EASE.out,
        clearProps: 'filter',
        scrollTrigger: { trigger: '.mw-rsvp__envelope', start: 'top 88%', once: true },
      })
      reveal('.mw-rsvp__head > *', { trigger: '.mw-rsvp__head', stagger: 0.12 })
      gsap.from('.mw-rsvp__card', {
        clipPath: 'inset(0 50% 0 50%)',
        duration: 1.3,
        ease: EASE.expo,
        scrollTrigger: { trigger: '.mw-rsvp__card', start: 'top 85%', once: true },
      })
      reveal('.mw-form > *', { trigger: '.mw-form', stagger: 0.1, start: 'top 85%', delay: 0.4 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      gsap.from('.mw-rsvp__seal', { scale: 1.5, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' })
      drawOn('.mw-rsvp__seal .mw-draw', { trigger: null, stagger: 0.3, duration: 0.8, delay: 0.5 })
      reveal('.mw-rsvp__thanks > :not(.mw-rsvp__seal)', { trigger: null, stagger: 0.15, delay: 0.7 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  const initials = `${data.couple.brideName.charAt(0)} & ${data.couple.groomName.charAt(0)}`

  return (
    <section ref={ref} className="mw-section mw-rsvp" aria-label="RSVP">
      <div className="mw-section__inner">
        <img className="mw-rsvp__envelope" src={envelopeSrc} alt="" aria-hidden="true" width={680} height={421} loading="lazy" />
        <div className="mw-rsvp__head">
          <p className="mw-eyebrow">Kindly reply</p>
          <h2 className="mw-title">Will you join us?</h2>
          <p className="mw-lede mw-rsvp__lede">Your presence would honour both our families.</p>
        </div>

        <div className="mw-rsvp__card mw-panel">
          {sent ? (
            <div className="mw-rsvp__thanks" role="status">
              <svg className="mw-rsvp__seal" viewBox="0 0 80 80" aria-hidden="true">
                <defs>
                  <radialGradient id="mw-rsvp-wax" cx="38%" cy="32%" r="72%">
                    <stop offset="0" stopColor="#ecd59a" />
                    <stop offset="0.5" stopColor="#c6a45e" />
                    <stop offset="1" stopColor="#866830" />
                  </radialGradient>
                </defs>
                <path
                  d="M40 3 C47 3 50 6 55 7 C61 8 65 9 69 14 C73 19 72 23 75 28 C78 33 77 36 77 40 C77 46 74 49 73 54 C72 60 70 64 66 68 C61 72 57 71 52 74 C47 77 44 77 40 77 C34 77 31 74 26 73 C20 72 16 70 12 66 C8 61 9 57 6 52 C3 47 3 44 3 40 C3 34 6 31 7 26 C8 20 10 16 14 12 C19 8 23 9 28 6 C33 3 36 3 40 3Z"
                  fill="url(#mw-rsvp-wax)"
                />
                <circle className="mw-draw" pathLength="1" cx="40" cy="40" r="27" />
                <path className="mw-draw" pathLength="1" d="M28 41 L36 49 L53 31" />
              </svg>
              <h3 className="mw-rsvp__thanks-title">Shukriya</h3>
              <p className="mw-body">
                {form.attending ? 'We cannot wait to celebrate with you.' : 'You will be missed. Thank you for letting us know.'}
              </p>
              <p className="mw-rsvp__thanks-sign">{initials}</p>
            </div>
          ) : (
            <form className="mw-form" onSubmit={submit} noValidate>
              <div className="mw-field">
                <label className="mw-field__label" htmlFor="mw-rsvp-name">Your name</label>
                <input
                  id="mw-rsvp-name"
                  className="mw-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </div>

              <div className="mw-field" role="group" aria-label="Will you attend?">
                <span className="mw-field__label">Will you attend?</span>
                <div className="mw-choice">
                  <button
                    type="button"
                    className={`mw-btn${form.attending === true ? ' is-active' : ''}`}
                    aria-pressed={form.attending === true}
                    onClick={() => update('attending', true)}
                  >
                    Joyfully accept
                  </button>
                  <button
                    type="button"
                    className={`mw-btn${form.attending === false ? ' is-active' : ''}`}
                    aria-pressed={form.attending === false}
                    onClick={() => update('attending', false)}
                  >
                    Regretfully decline
                  </button>
                </div>
              </div>

              {form.attending === true ? (
                <div className="mw-form__extra">
                  <div className="mw-field">
                    <label className="mw-field__label" htmlFor="mw-rsvp-guests">Guests</label>
                    <select
                      id="mw-rsvp-guests"
                      className="mw-input"
                      value={form.guestCount}
                      onChange={(e) => update('guestCount', Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mw-field">
                    <label className="mw-field__label" htmlFor="mw-rsvp-diet">Dietary needs</label>
                    <input
                      id="mw-rsvp-diet"
                      className="mw-input"
                      type="text"
                      placeholder="Optional"
                      value={form.dietary}
                      onChange={(e) => update('dietary', e.target.value)}
                    />
                  </div>
                </div>
              ) : null}

              {status === 'error' ? (
                <p className="mw-form__error" role="alert">Something went wrong. Please try again.</p>
              ) : null}

              <button type="submit" className="mw-btn mw-btn--solid" disabled={!canSubmit}>
                {status === 'sending' ? 'Sending…' : 'Send reply'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'rsvp',
  Component: Rsvp,
  particles: [
    { sprite: 'pearl', motion: 'float', count: 5, size: [6, 10], opacity: [0.4, 0.8], zone: 'margins', color: 'pearl' },
    { sprite: 'mogra', motion: 'drift', count: 4, size: [8, 12], opacity: [0.4, 0.75], zone: 'margins', color: 'pearl' },
    { sprite: 'mukaish', motion: 'twinkle', count: 4, size: [6, 10], opacity: [0.25, 0.65], zone: 'margins', color: 'goldBright' },
  ],
  Divider: RsvpDivider,
}

export default plugin

/* RSVP — uses the shared useRsvp state; markup and animation are this section's own.
   Framed by two lace-trimmed drapes with pearl tie-backs; a ribboned letter and a feather quill head the page,
   and the fields stay calm: underlined inputs on bare ivory, no card.
   Animation: drapes ease in from the edges, the letter focus-pulls, fields follow; on success a lace
   seal draws itself and the check mark is written inside it. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useRsvp, lacePath, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import RsvpDivider from './Divider'
import drape from '../../assets/generated/rsvp-drape.webp'
import letter from '../../assets/generated/rsvp-header.webp'
import './rsvp.css'

const SEAL = lacePath(36, 36, 31, 31, 18)

function Rsvp({ ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      // drapes ease in from their own edges; the right one is flipped with CSS, so both only fade and slide on x
      gsap.from('.sw-rsvp__drape--l', { opacity: 0, xPercent: -14, duration: 1.8, ease: EASE.expo, scrollTrigger: { trigger: '.sw-rsvp', start: 'top 82%', once: true } })
      gsap.from('.sw-rsvp__drape--r', { opacity: 0, xPercent: 14, duration: 1.8, ease: EASE.expo, scrollTrigger: { trigger: '.sw-rsvp', start: 'top 82%', once: true } })
      reveal('.sw-rsvp__head > *', { trigger: '.sw-rsvp__head', stagger: 0.12 })
      reveal('.sw-form > *', { trigger: '.sw-form', stagger: 0.1, start: 'top 88%' })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  // Success state: the lace seal draws itself, then the check is written.
  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      drawOn('.sw-rsvp__check .sw-draw', { trigger: null, stagger: 0.45, duration: 1.1 })
      reveal('.sw-rsvp__thanks > *', { trigger: null, stagger: 0.15 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sw-section sw-rsvp" aria-label="RSVP">
      <img className="sw-rsvp__drape sw-rsvp__drape--l" src={drape} alt="" loading="lazy" decoding="async" />
      <img className="sw-rsvp__drape sw-rsvp__drape--r" src={drape} alt="" loading="lazy" decoding="async" />

      <div className="sw-section__inner">
        <div className="sw-rsvp__head">
          <img className="sw-rsvp__letter" src={letter} alt="" loading="lazy" decoding="async" />
          <p className="sw-eyebrow">R.S.V.P.</p>
          <h2 className="sw-title">Will you join us?</h2>
          <p className="sw-lede sw-rsvp__lede">We would be honoured by your presence.</p>
        </div>

        {sent ? (
          <div className="sw-rsvp__thanks" role="status">
            <svg className="sw-rsvp__check" viewBox="0 0 72 72" aria-hidden="true">
              <path className="sw-draw" pathLength="1" d={SEAL} />
              <circle className="sw-draw sw-draw--blue" pathLength="1" cx="36" cy="36" r="23" />
              <path className="sw-draw" pathLength="1" d="M25 37 L33 45 L48 27" />
            </svg>
            <h3 className="sw-title" style={{ fontSize: 30 }}>Thank you</h3>
            <p className="sw-body">
              {form.attending ? 'We cannot wait to celebrate with you.' : 'You will be missed. Thank you for letting us know.'}
            </p>
          </div>
        ) : (
          <form className="sw-form" onSubmit={submit} noValidate>
            <div className="sw-field">
              <label className="sw-field__label" htmlFor="sw-rsvp-name">Your name</label>
              <input
                id="sw-rsvp-name"
                className="sw-input"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                required
              />
            </div>

            <div className="sw-field" role="group" aria-label="Will you attend?">
              <span className="sw-field__label">Will you attend?</span>
              <div className="sw-choice">
                <button
                  type="button"
                  className={`sw-btn${form.attending === true ? ' is-active' : ''}`}
                  aria-pressed={form.attending === true}
                  onClick={() => update('attending', true)}
                >
                  Joyfully accept
                </button>
                <button
                  type="button"
                  className={`sw-btn${form.attending === false ? ' is-active' : ''}`}
                  aria-pressed={form.attending === false}
                  onClick={() => update('attending', false)}
                >
                  Regretfully decline
                </button>
              </div>
            </div>

            {form.attending === true ? (
              <>
                <div className="sw-field">
                  <label className="sw-field__label" htmlFor="sw-rsvp-guests">Guests</label>
                  <select
                    id="sw-rsvp-guests"
                    className="sw-input"
                    value={form.guestCount}
                    onChange={(e) => update('guestCount', Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div className="sw-field">
                  <label className="sw-field__label" htmlFor="sw-rsvp-diet">Dietary needs</label>
                  <input
                    id="sw-rsvp-diet"
                    className="sw-input"
                    type="text"
                    placeholder="Optional"
                    value={form.dietary}
                    onChange={(e) => update('dietary', e.target.value)}
                  />
                </div>
              </>
            ) : null}

            {status === 'error' ? (
              <p className="sw-form__error" role="alert">Something went wrong. Please try again.</p>
            ) : null}

            {/* wrapper takes the reveal: GSAP must not own the button's opacity (disabled state + CSS transition) */}
            <div className="sw-form__submit">
              <button type="submit" className="sw-btn sw-btn--solid" disabled={!canSubmit}>
                {status === 'sending' ? 'Sending…' : 'Send RSVP'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'rsvp',
  Component: Rsvp,
  particles: [
    { sprite: 'feather', motion: 'fall', count: 4, size: [13, 22], opacity: [0.5, 0.85], zone: 'margins', color: 'pearl' },
    { sprite: 'forgetmenot', motion: 'float', count: 4, size: [11, 16], opacity: [0.4, 0.8], zone: 'lower', color: 'mist' },
  ],
  Divider: RsvpDivider,
}

export default plugin

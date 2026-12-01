/* RSVP — "Kindly Reply". A painted tableau (a teak tray with lanterns, attar bottles and a bowl of
   dates) sits above a calm lime-wash reply card; the useRsvp state is shared, markup and motion are
   this section's own. Animation: the tableau settles in with a slow focus-pull, fields appear one by one;
   on success the khatam seal draws itself. Depth: the tableau runs slightly ahead of the card. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, drawOn, useRsvp, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import RsvpDivider from './Divider'
import tableauSrc from '../../assets/generated/rsvp-tableau.webp'
import './rsvp.css'

function Rsvp({ ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  useDepthParallax(ref, ctx.reducedMotion)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.kn-rsvp__tableau', { opacity: 0, filter: 'blur(8px)', scale: 1.04, duration: 1.6, ease: EASE.expo, scrollTrigger: { trigger: '.kn-rsvp__tableau', start: 'top 88%', once: true } })
      reveal('.kn-rsvp__head > *', { trigger: '.kn-rsvp__head', stagger: 0.12 })
      reveal('.kn-form > *', { trigger: '.kn-form', stagger: 0.09, start: 'top 90%' })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  // Success state: the check draws itself.
  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      drawOn('.kn-rsvp__check .kn-draw', { trigger: null, stagger: 0.4, duration: 0.9 })
      reveal('.kn-rsvp__thanks > *', { trigger: null, stagger: 0.15 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="kn-section kn-rsvp" aria-label="RSVP">
      <div className="kn-section__inner">
        <div className="kn-rsvp__stage kn-depth" data-depth="-0.04">
          <img className="kn-rsvp__tableau" src={tableauSrc} alt="" width={900} height={506} loading="lazy" decoding="async" />
        </div>
        <div className="kn-rsvp__head">
          <p className="kn-rsvp__arabic" dir="rtl" lang="ar">أهلاً وسهلاً</p>
          <p className="kn-eyebrow">RSVP</p>
          <h2 className="kn-title">Will you join us?</h2>
          <p className="kn-lede kn-rsvp__lede">A seat is kept on the poomukham. Tell us you will be there.</p>
        </div>

        {sent ? (
          <div className="kn-rsvp__thanks" role="status">
            <svg className="kn-rsvp__check" viewBox="0 0 64 64" aria-hidden="true">
              <path className="kn-draw" pathLength="1" d="M32 3 L40 24 L61 32 L40 40 L32 61 L24 40 L3 32 L24 24 Z" />
              <path className="kn-draw" pathLength="1" d="M21 33 L29 41 L44 24" />
            </svg>
            <h3 className="kn-title kn-rsvp__thanks-title">Jazakallahu khairan</h3>
            <p className="kn-body">
              {form.attending ? 'Your place is kept. We cannot wait to celebrate with you, in shaa Allah.' : 'You will be missed, and kept in our duas. Thank you for letting us know.'}
            </p>
          </div>
        ) : (
          <form className="kn-form" onSubmit={submit} noValidate>
            <div className="kn-field">
              <label className="kn-field__label" htmlFor="kn-rsvp-name">Your name</label>
              <input
                id="kn-rsvp-name"
                className="kn-input"
                type="text"
                autoComplete="name"
                placeholder="Full name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                required
              />
            </div>

            <div className="kn-field" role="group" aria-label="Will you attend?">
              <span className="kn-field__label">Will you attend?</span>
              <div className="kn-choice">
                <button
                  type="button"
                  className={`kn-btn${form.attending === true ? ' is-active' : ''}`}
                  aria-pressed={form.attending === true}
                  onClick={() => update('attending', true)}
                >
                  Yes, I will come
                </button>
                <button
                  type="button"
                  className={`kn-btn${form.attending === false ? ' is-active' : ''}`}
                  aria-pressed={form.attending === false}
                  onClick={() => update('attending', false)}
                >
                  I cannot make it
                </button>
              </div>
            </div>

            {form.attending === true ? (
              <>
                <div className="kn-field">
                  <label className="kn-field__label" htmlFor="kn-rsvp-guests">Guests</label>
                  <select
                    id="kn-rsvp-guests"
                    className="kn-input"
                    value={form.guestCount}
                    onChange={(e) => update('guestCount', Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div className="kn-field">
                  <label className="kn-field__label" htmlFor="kn-rsvp-diet">Dietary needs</label>
                  <input
                    id="kn-rsvp-diet"
                    className="kn-input"
                    type="text"
                    placeholder="Optional"
                    value={form.dietary}
                    onChange={(e) => update('dietary', e.target.value)}
                  />
                </div>
              </>
            ) : null}

            {status === 'error' ? (
              <p className="kn-form__error" role="alert">Something went wrong. Please try again.</p>
            ) : null}

            <button type="submit" className="kn-btn kn-btn--solid" disabled={!canSubmit}>
              {status === 'sending' ? 'Sending…' : 'Send RSVP'}
            </button>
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
    { sprite: 'glow', motion: 'float', count: 6, size: [9, 15], opacity: [0.3, 0.65], zone: 'margins', color: 'lamp' },
    { sprite: 'bud', motion: 'drift', count: 4, size: [10, 16], opacity: [0.4, 0.75], zone: 'margins', color: 'mulla' },
  ],
  Divider: RsvpDivider,
}

export default plugin

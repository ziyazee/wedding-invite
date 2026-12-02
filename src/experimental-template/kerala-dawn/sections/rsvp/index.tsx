/* RSVP — Poomukham hospitality with the Ashtamangalyam & Aranmula Valkannadi welcome tableau.
   Accessible reply form with validation, loading state, and a stroke-drawn Ashtadala Thamara seal. */

import { useEffect, useId, useRef } from 'react'
import { useGSAP, reveal, drawOn, useRsvp, useDepthParallax } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import tableauSrc from '../../assets/generated/rsvp-ashtamangalyam-tableau.webp'
import RsvpDivider from './Divider'
import './rsvp.css'

function Rsvp({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const checkRef = useRef<SVGSVGElement>(null)
  const uid = useId()
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)

  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.kd-rsvp__stage', { trigger: ref.current, start: 'top 88%', duration: 1.15 })
      reveal('.kd-rsvp__head > *, .kd-form', { trigger: '.kd-rsvp__head', stagger: 0.11 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  useEffect(() => {
    if (!sent || ctx.reducedMotion || !checkRef.current) return
    drawOn(checkRef.current.querySelectorAll('.kd-draw'), {
      trigger: null,
      duration: 0.95,
      stagger: 0.14,
    })
  }, [sent, ctx.reducedMotion])

  return (
    <section ref={ref} className="kd-section kd-rsvp" aria-labelledby="kd-rsvp-title">
      <div className="kd-section__inner">
        <div className="kd-rsvp__stage kd-depth" data-depth="-0.03" aria-hidden="true">
          <img
            className="kd-rsvp__tableau"
            src={tableauSrc}
            alt=""
            width="840"
            height="481"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="kd-rsvp__head">
          <p className="kd-malayalam kd-rsvp__eyebrow" lang="ml">സ്വാഗതം</p>
          <h2 id="kd-rsvp-title" className="kd-title">Grace Our Poomukham</h2>
          {data.personalNote ? <p className="kd-lede kd-rsvp__lede">{data.personalNote}</p> : null}
        </div>

        {sent ? (
          <div className="kd-rsvp__thanks" role="status" aria-live="polite">
            <svg ref={checkRef} className="kd-rsvp__check" viewBox="0 0 68 68" aria-hidden="true">
              <circle className="kd-draw" pathLength="1" cx="34" cy="34" r="29" />
              <circle className="kd-draw" pathLength="1" cx="34" cy="34" r="23" />
              <path className="kd-draw" pathLength="1" d="M22 35 L30.5 43 L46.5 26" />
            </svg>
            <p className="kd-title kd-rsvp__thanks-title">Nanni &mdash; Thank You</p>
            <p className="kd-body">
              {form.attending
                ? `We look forward to welcoming you, ${form.name}, to the morning Vivaham and Elayila Sadhya.`
                : `Thank you, ${form.name}. Your warm blessings will shine beside the Nilavilakku on our morning.`}
            </p>
          </div>
        ) : (
          <form className="kd-form" onSubmit={submit} noValidate>
            <div className="kd-field">
              <label className="kd-field__label" htmlFor={`${uid}-name`}>Your Name &amp; Family</label>
              <input
                id={`${uid}-name`}
                className="kd-input"
                type="text"
                autoComplete="name"
                required
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
              />
            </div>

            <div className="kd-field">
              <span className="kd-field__label" id={`${uid}-att`}>Will You Join Us?</span>
              <div className="kd-choice" role="group" aria-labelledby={`${uid}-att`}>
                <button
                  type="button"
                  className={`kd-btn${form.attending === true ? ' is-active' : ''}`}
                  aria-pressed={form.attending === true}
                  onClick={() => update('attending', true)}
                >
                  Joyfully Attending
                </button>
                <button
                  type="button"
                  className={`kd-btn${form.attending === false ? ' is-active' : ''}`}
                  aria-pressed={form.attending === false}
                  onClick={() => update('attending', false)}
                >
                  Sending Blessings
                </button>
              </div>
            </div>

            {form.attending !== false ? (
              <>
                <div className="kd-field">
                  <label className="kd-field__label" htmlFor={`${uid}-guests`}>Number of Guests</label>
                  <select
                    id={`${uid}-guests`}
                    className="kd-input"
                    value={form.guestCount}
                    onChange={(e) => update('guestCount', Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <div className="kd-field">
                  <label className="kd-field__label" htmlFor={`${uid}-diet`}>Travel or Sadhya Notes (Optional)</label>
                  <input
                    id={`${uid}-diet`}
                    className="kd-input"
                    type="text"
                    placeholder="Arrival timing, seating, or dietary preferences"
                    value={form.dietary}
                    onChange={(e) => update('dietary', e.target.value)}
                  />
                </div>
              </>
            ) : null}

            {status === 'error' ? (
              <p className="kd-form__error" role="alert">
                We could not record your response right now. Please try again in a moment.
              </p>
            ) : null}

            <button type="submit" className="kd-btn kd-btn--solid" disabled={!canSubmit}>
              {status === 'sending' ? 'Sending Response…' : 'Confirm RSVP'}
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
    { sprite: 'nellu', motion: 'drift', count: 7, size: [10, 16], opacity: [0.35, 0.78], zone: 'margins', color: 'goldBright' },
    { sprite: 'kuruthola', motion: 'float', count: 5, size: [12, 18], opacity: [0.28, 0.65], zone: 'margins', color: 'kuruthola' },
    { sprite: 'mulla', motion: 'fall', count: 5, size: [10, 15], opacity: [0.38, 0.75], zone: 'upper', color: 'ivory' },
  ],
  Divider: RsvpDivider,
}

export default plugin

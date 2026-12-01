/* RSVP — the hospitality tray. A brass-rimmed tray of dates, a gulabpash and a sage wax seal sits on
   the top edge of a calm limestone card; the form is inscribed underlines and arched choice tablets,
   solid stone, no frosted panels. Reply-by date comes from data.rsvpBy.
   Animation: the tray sets down onto the card edge, fields focus in one by one; on success an
   eight-point seal draws itself around a check and the thanks settles. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useRsvp, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import { khatamPath } from '../ornaments'
import traySrc from '../../assets/generated/rsvp-tray-header.webp'
import './rsvp.css'

function formatReplyBy(date: string): string {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}

function Rsvp({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      reveal('.sgn-rsvp__head > *', { trigger: '.sgn-rsvp__head', stagger: 0.12 })
      const st = { trigger: '.sgn-rsvp__card', start: 'top 82%', once: true }
      gsap.from('.sgn-rsvp__card', { opacity: 0, scale: 0.97, duration: 1.1, ease: EASE.out, scrollTrigger: st })
      gsap.from('.sgn-rsvp__tray', { opacity: 0, scale: 1.08, filter: 'blur(6px)', duration: 1.4, delay: 0.2, ease: EASE.expo, clearProps: 'filter', scrollTrigger: st })
      reveal('.sgn-form > *', { trigger: '.sgn-form', stagger: 0.1, start: 'top 88%', delay: 0.3 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      drawOn('.sgn-rsvp__seal .sgn-draw', { trigger: null, stagger: 0.25, duration: 1 })
      reveal('.sgn-rsvp__thanks > :not(.sgn-rsvp__seal)', { trigger: null, stagger: 0.15, delay: 0.5 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sgn-section sgn-rsvp" aria-label="RSVP">
      <div className="sgn-section__inner">
        <div className="sgn-rsvp__head">
          <p className="sgn-eyebrow">Kindly respond</p>
          <h2 className="sgn-title">
            Will you <em>join</em> us?
          </h2>
          {data.personalNote ? <p className="sgn-body sgn-rsvp__note">{data.personalNote}</p> : null}
          {data.rsvpBy ? (
            <p className="sgn-rsvp__by">
              Please reply by <strong>{formatReplyBy(data.rsvpBy)}</strong>
            </p>
          ) : null}
        </div>

        <div className="sgn-rsvp__card">
          <img className="sgn-rsvp__tray" src={traySrc} alt="" width={753} height={411} loading="lazy" decoding="async" />

          {sent ? (
            <div className="sgn-rsvp__thanks" role="status">
              <svg className="sgn-rsvp__seal" viewBox="0 0 80 80" aria-hidden="true">
                <path className="sgn-draw" pathLength="1" d={khatamPath(36, 40, 40)} />
                <circle className="sgn-draw sgn-draw--fine" pathLength="1" cx="40" cy="40" r="24" />
                <path className="sgn-draw sgn-draw--sage" pathLength="1" d="M29 41 L37 49 L52 32" />
              </svg>
              <h3 className="sgn-rsvp__thanks-title">JazakAllahu khayran</h3>
              <p className="sgn-body">
                {form.attending
                  ? 'Thank you. We cannot wait to celebrate with you, in shaa Allah.'
                  : 'You will be missed. Thank you for letting us know, and for your du\u2019as.'}
              </p>
            </div>
          ) : (
            <form className="sgn-form" onSubmit={submit} noValidate>
              <div className="sgn-field">
                <label className="sgn-field__label" htmlFor="sgn-rsvp-name">Your name</label>
                <input
                  id="sgn-rsvp-name"
                  className="sgn-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </div>

              <div className="sgn-field" role="group" aria-labelledby="sgn-rsvp-attend">
                <span id="sgn-rsvp-attend" className="sgn-field__label">Will you attend?</span>
                <div className="sgn-choice">
                  <button
                    type="button"
                    className={`sgn-btn sgn-btn--tablet${form.attending === true ? ' is-active' : ''}`}
                    aria-pressed={form.attending === true}
                    onClick={() => update('attending', true)}
                  >
                    Joyfully accept
                  </button>
                  <button
                    type="button"
                    className={`sgn-btn sgn-btn--tablet${form.attending === false ? ' is-active' : ''}`}
                    aria-pressed={form.attending === false}
                    onClick={() => update('attending', false)}
                  >
                    Regretfully decline
                  </button>
                </div>
              </div>

              {form.attending === true ? (
                <>
                  <div className="sgn-field">
                    <label className="sgn-field__label" htmlFor="sgn-rsvp-guests">Number of guests</label>
                    <select
                      id="sgn-rsvp-guests"
                      className="sgn-input"
                      value={form.guestCount}
                      onChange={(e) => update('guestCount', Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n === 1 ? 'Just me' : `${n} guests`}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sgn-field">
                    <label className="sgn-field__label" htmlFor="sgn-rsvp-diet">Dietary needs</label>
                    <input
                      id="sgn-rsvp-diet"
                      className="sgn-input"
                      type="text"
                      placeholder="Optional · all food is halal"
                      value={form.dietary}
                      onChange={(e) => update('dietary', e.target.value)}
                    />
                  </div>
                </>
              ) : null}

              {status === 'error' ? (
                <p className="sgn-form__error" role="alert">Something went wrong. Please try again.</p>
              ) : null}

              <button type="submit" className="sgn-btn sgn-btn--solid" disabled={!canSubmit}>
                {status === 'sending' ? 'Sending…' : 'Send our reply'}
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
    { sprite: 'gypsophila', motion: 'drift', count: 5, size: [18, 26], opacity: [0.5, 0.85], zone: 'margins', color: 'jasmine' },
    { sprite: 'gilt-mote', motion: 'float', count: 6, size: [8, 12], opacity: [0.25, 0.6], zone: 'full', color: 'goldBright' },
  ],
}

export default plugin

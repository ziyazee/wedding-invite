/* RSVP — an island window with open cobalt shutters crowns a whitewashed letter card holding the form.
   Uses the shared useRsvp state; markup and animation are this section's own.
   Animation: the window swings open from the sill, heading and fields come into focus,
   on success an olive wreath draws itself around a cobalt tick. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useRsvp, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import RsvpDivider from './Divider'
import windowArt from '../../assets/generated/rsvp-shutter-header.webp'
import './rsvp.css'

function Rsvp({ ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.sb-rsvp__window', {
        opacity: 0,
        scaleX: 0.55,
        scaleY: 0.9,
        filter: 'blur(8px)',
        transformOrigin: '50% 85%',
        duration: 1.4,
        ease: EASE.expo,
        clearProps: 'filter',
        scrollTrigger: { trigger: '.sb-rsvp__window', start: 'top 86%', once: true },
      })
      reveal('.sb-rsvp__head > *', { trigger: '.sb-rsvp__head', stagger: 0.12 })
      gsap.from('.sb-rsvp__card', {
        opacity: 0,
        scale: 0.96,
        duration: 1,
        ease: EASE.out,
        clearProps: 'transform',
        scrollTrigger: { trigger: '.sb-rsvp__card', start: 'top 86%', once: true },
      })
      reveal('.sb-form > *', { trigger: '.sb-form', stagger: 0.1, start: 'top 86%', delay: 0.2 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  // Success state: the wreath and tick draw themselves.
  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      drawOn('.sb-rsvp__wreath .sb-draw', { trigger: null, stagger: 0.12, duration: 1 })
      gsap.from('.sb-rsvp__wreath .sb-rsvp__tick-bg', { scale: 0, transformOrigin: '50% 50%', duration: 0.6, ease: 'back.out(2)', delay: 0.6 })
      reveal('.sb-rsvp__thanks > :not(svg)', { trigger: null, stagger: 0.15, delay: 0.5 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="sb-section sb-rsvp" aria-label="RSVP">
      <div className="sb-section__inner">
        <img className="sb-rsvp__window" src={windowArt} alt="" width={480} height={509} loading="lazy" decoding="async" />
        <div className="sb-rsvp__head">
          <p className="sb-eyebrow">Kindly reply</p>
          <h2 className="sb-title">
            Will you <span className="sb-script sb-rsvp__accent">join us?</span>
          </h2>
          <p className="sb-lede sb-rsvp__lede">We would be honoured to have you by our side.</p>
        </div>

        <div className="sb-rsvp__card">
          {sent ? (
            <div className="sb-rsvp__thanks" role="status">
              <svg className="sb-rsvp__wreath" width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
                <path className="sb-draw" pathLength="1" d="M48 88 C24 86 10 68 10 48 C10 32 18 20 30 13" />
                <path className="sb-draw" pathLength="1" d="M48 88 C72 86 86 68 86 48 C86 32 78 20 66 13" />
                <path className="sb-draw" pathLength="1" d="M14 62 C8 58 7 52 9 47 C14 50 16 56 14 62Z M12 44 C7 39 7 33 10 29 C14 33 15 39 12 44Z M18 28 C15 22 17 17 21 14 C24 19 23 24 18 28Z M26 76 C20 76 16 72 15 67 C21 67 25 71 26 76Z" />
                <path className="sb-draw" pathLength="1" d="M82 62 C88 58 89 52 87 47 C82 50 80 56 82 62Z M84 44 C89 39 89 33 86 29 C82 33 81 39 84 44Z M78 28 C81 22 79 17 75 14 C72 19 73 24 78 28Z M70 76 C76 76 80 72 81 67 C75 67 71 71 70 76Z" />
                <circle className="sb-rsvp__tick-bg" cx="48" cy="48" r="20" />
                <path className="sb-draw sb-rsvp__tick" pathLength="1" d="M39 48.5 L45.5 55 L58 41" />
              </svg>
              <h3 className="sb-title sb-rsvp__thanks-title">Thank you</h3>
              <p className="sb-body">
                {form.attending ? 'We cannot wait to celebrate with you by the sea.' : 'You will be missed. Thank you for letting us know.'}
              </p>
            </div>
          ) : (
            <form className="sb-form" onSubmit={submit} noValidate>
              <div className="sb-field">
                <label className="sb-field__label" htmlFor="sb-rsvp-name">Your name</label>
                <input
                  id="sb-rsvp-name"
                  className="sb-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </div>

              <div className="sb-field" role="group" aria-label="Will you attend?">
                <span className="sb-field__label">Will you attend?</span>
                <div className="sb-choice">
                  <button
                    type="button"
                    className={`sb-btn${form.attending === true ? ' is-active' : ''}`}
                    aria-pressed={form.attending === true}
                    onClick={() => update('attending', true)}
                  >
                    Joyfully accept
                  </button>
                  <button
                    type="button"
                    className={`sb-btn${form.attending === false ? ' is-active' : ''}`}
                    aria-pressed={form.attending === false}
                    onClick={() => update('attending', false)}
                  >
                    Regretfully decline
                  </button>
                </div>
              </div>

              {form.attending === true ? (
                <>
                  <div className="sb-field">
                    <label className="sb-field__label" htmlFor="sb-rsvp-guests">Guests</label>
                    <select
                      id="sb-rsvp-guests"
                      className="sb-input"
                      value={form.guestCount}
                      onChange={(e) => update('guestCount', Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sb-field">
                    <label className="sb-field__label" htmlFor="sb-rsvp-diet">Dietary needs</label>
                    <input
                      id="sb-rsvp-diet"
                      className="sb-input"
                      type="text"
                      placeholder="Optional"
                      value={form.dietary}
                      onChange={(e) => update('dietary', e.target.value)}
                    />
                  </div>
                </>
              ) : null}

              {status === 'error' ? (
                <p className="sb-form__error" role="alert">Something went wrong. Please try again.</p>
              ) : null}

              <button type="submit" className="sb-btn sb-btn--solid" disabled={!canSubmit}>
                {status === 'sending' ? 'Sending…' : 'Send RSVP'}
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
    { sprite: 'olive-leaf', motion: 'drift', count: 6, size: [10, 16], opacity: [0.35, 0.6], zone: 'margins', color: 'olive' },
    { sprite: 'bract', motion: 'fall', count: 4, size: [10, 15], opacity: [0.4, 0.7], zone: 'margins', color: 'dawn' },
  ],
  Divider: RsvpDivider,
}

export default plugin

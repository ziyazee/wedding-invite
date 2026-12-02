/* RSVP — "Kindly Respond". A reply-card tableau (envelope, sage linen, gypsophila, a brass pen and a
   spare seal) opens the section, the couple's initials written live on its blank card. The form sits
   on the open paper between two olive vines that grow up its sides — no panel, just ruled stationery
   lines and olive pills.
   Animation: the tableau settles out of a soft blur, the initials ink in, the vines draw with the
   scroll; on success a wax-seal ring and olive sprig draw themselves. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useRsvp, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import RsvpDivider from './Divider'
import tableau from '../../assets/generated/rsvp-envelope-tableau.webp'
import './rsvp.css'

function formatReplyBy(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Vine({ side }: { side: 'l' | 'r' }) {
  return (
    <svg className={`bt-rsvp__vine bt-rsvp__vine--${side}`} viewBox="0 0 30 400" preserveAspectRatio="none" aria-hidden="true">
      <path className="bt-draw" pathLength="1" d="M15 398 C8 340 22 290 14 230 C7 170 22 120 15 60 C12 36 16 18 15 2" />
      <path className="bt-draw" pathLength="1" d="M14 340 C6 334 2 326 2 318 M15 286 C24 280 28 272 28 264 M13 214 C5 208 2 200 2 192 M17 150 C25 144 28 136 28 128 M14 88 C6 82 3 74 3 66 M15 34 C22 28 25 22 25 16" />
    </svg>
  )
}

function Rsvp({ data, ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)
  const initials = `${data.couple.brideName.charAt(0)} & ${data.couple.groomName.charAt(0)}`

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      const st = { trigger: '.bt-rsvp__tableau', start: 'top 85%', once: true }
      gsap.from('.bt-rsvp__tableau img', { opacity: 0, filter: 'blur(10px)', scale: 0.96, duration: 1.4, ease: EASE.out, clearProps: 'filter', scrollTrigger: st })
      gsap.from('.bt-rsvp__initials', { opacity: 0, filter: 'blur(6px)', duration: 1.2, delay: 0.7, clearProps: 'filter', scrollTrigger: st })
      reveal('.bt-rsvp__head > *', { trigger: '.bt-rsvp__head', stagger: 0.12 })
      gsap.from('.bt-rsvp__vine .bt-draw', {
        strokeDashoffset: 1,
        ease: 'none',
        stagger: 0.05,
        scrollTrigger: { trigger: '.bt-rsvp__sheet', start: 'top 85%', end: 'bottom 70%', scrub: 0.8 },
      })
      reveal('.bt-form > *', { trigger: '.bt-form', stagger: 0.1, start: 'top 88%' })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      drawOn('.bt-rsvp__check .bt-draw', { trigger: null, stagger: 0.25, duration: 0.9 })
      reveal('.bt-rsvp__thanks > *', { trigger: null, stagger: 0.15 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="bt-section bt-rsvp" aria-label="RSVP">
      <div className="bt-rsvp__tableau">
        <img src={tableau} alt="" width={760} height={438} loading="lazy" decoding="async" />
        <span className="bt-rsvp__initials bt-script" aria-hidden="true">
          {initials}
        </span>
      </div>

      <div className="bt-section__inner">
        <div className="bt-rsvp__head">
          <p className="bt-rsvp__kindly bt-script">Kindly</p>
          <h2 className="bt-rsvp__respond">Respond</h2>
          <p className="bt-rsvp__by">
            {data.rsvpBy ? `by ${formatReplyBy(data.rsvpBy)}` : 'at your earliest convenience'}
          </p>
        </div>

        <div className="bt-rsvp__sheet">
          <Vine side="l" />
          <Vine side="r" />

          {sent ? (
            <div className="bt-rsvp__thanks" role="status">
              <svg className="bt-rsvp__check" viewBox="0 0 64 64" aria-hidden="true">
                <circle className="bt-draw" pathLength="1" cx="32" cy="32" r="28" />
                <circle className="bt-draw" pathLength="1" cx="32" cy="32" r="22" />
                <path className="bt-draw" pathLength="1" d="M32 46 V18 M32 24 L25 19 M32 24 L39 19 M32 31 L24 26 M32 31 L40 26 M32 38 L25 33 M32 38 L39 33" />
              </svg>
              <h3 className="bt-rsvp__thanks-title">Jazakum Allahu khayran</h3>
              <p className="bt-body">
                {form.attending ? 'Your reply is sealed. We cannot wait to celebrate with you.' : 'You will be missed. Thank you for letting us know.'}
              </p>
            </div>
          ) : (
            <form className="bt-form" onSubmit={submit} noValidate>
              <div className="bt-field">
                <label className="bt-field__label" htmlFor="bt-rsvp-name">Name of guest</label>
                <input
                  id="bt-rsvp-name"
                  className="bt-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </div>

              <div className="bt-field" role="group" aria-label="Will you attend?">
                <span className="bt-field__label">Will you attend?</span>
                <div className="bt-choice">
                  <button
                    type="button"
                    className={`bt-btn${form.attending === true ? ' is-active' : ''}`}
                    aria-pressed={form.attending === true}
                    onClick={() => update('attending', true)}
                  >
                    Joyfully accepts
                  </button>
                  <button
                    type="button"
                    className={`bt-btn${form.attending === false ? ' is-active' : ''}`}
                    aria-pressed={form.attending === false}
                    onClick={() => update('attending', false)}
                  >
                    Regretfully declines
                  </button>
                </div>
              </div>

              {form.attending === true ? (
                <>
                  <div className="bt-field">
                    <label className="bt-field__label" htmlFor="bt-rsvp-guests">Number of guests</label>
                    <select
                      id="bt-rsvp-guests"
                      className="bt-input"
                      value={form.guestCount}
                      onChange={(e) => update('guestCount', Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                  <div className="bt-field">
                    <label className="bt-field__label" htmlFor="bt-rsvp-diet">Dietary requirements</label>
                    <input
                      id="bt-rsvp-diet"
                      className="bt-input"
                      type="text"
                      placeholder="Optional"
                      value={form.dietary}
                      onChange={(e) => update('dietary', e.target.value)}
                    />
                  </div>
                </>
              ) : null}

              {status === 'error' ? (
                <p className="bt-form__error" role="alert">Something went wrong. Please try again.</p>
              ) : null}

              <button type="submit" className="bt-btn bt-btn--solid" disabled={!canSubmit}>
                {status === 'sending' ? 'Sealing…' : 'Send reply'}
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
    { sprite: 'pressed-petal', motion: 'fall', count: 5, size: [12, 18], opacity: [0.45, 0.75], zone: 'margins', color: 'blush' },
    { sprite: 'gypsophila', motion: 'twinkle', count: 3, size: [12, 16], opacity: [0.6, 0.9], zone: 'margins', color: 'petal' },
  ],
  Divider: RsvpDivider,
}

export default plugin

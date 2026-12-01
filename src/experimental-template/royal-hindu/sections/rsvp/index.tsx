/* RSVP — "Swagatam": the welcome at the palace threshold. A painted swagatam tableau (urli of
   floating lotuses, gulabdani, kumkum casket, twin deepstambhas) stands over a silk patrika sheet
   with a scalloped gota border and drawn lotus corners. Uses the shared useRsvp state.
   Animation: the tableau comes into focus, the gota border and corners draw on, fields settle in;
   on success a lit diya draws itself. */

import { useRef } from 'react'
import { gsap, useGSAP, useDepthParallax, reveal, drawOn, useRsvp, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import RsvpDivider from './Divider'
import tableauSrc from '../../assets/generated/rsvp-swagatam-tableau.webp'
import './rsvp.css'

const CORNERS = ['tl', 'tr', 'bl', 'br'] as const

function LotusCorner({ at }: { at: (typeof CORNERS)[number] }) {
  return (
    <svg className={`rh-sheet__corner rh-sheet__corner--${at}`} viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
      <path className="rh-draw" pathLength="1" d="M4 36 V14 C4 8 8 4 14 4 H36" />
      <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M10 10 C10 16 14 20 20 20 C14 20 10 24 10 30 M10 10 C16 10 20 14 20 20 C20 14 24 10 30 10" />
      <circle className="rh-fill-sindoor" cx="10" cy="10" r="2" />
    </svg>
  )
}

function Rsvp({ ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)
  useDepthParallax(ref, ctx.reducedMotion)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.rh-rsvp__tableau img', {
        opacity: 0, scale: 0.92, filter: 'blur(10px)', duration: 1.4, ease: EASE.out, clearProps: 'filter',
        scrollTrigger: { trigger: '.rh-rsvp__tableau', start: 'top 85%', once: true },
      })
      reveal('.rh-rsvp__head > *', { trigger: '.rh-rsvp__head', stagger: 0.12 })
      gsap.fromTo(
        '.rh-sheet',
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: EASE.expo, clearProps: 'clipPath', scrollTrigger: { trigger: '.rh-sheet', start: 'top 86%', once: true } },
      )
      drawOn('.rh-sheet__corner .rh-draw', { trigger: '.rh-sheet', start: 'top 80%', stagger: 0.06, duration: 1.2, delay: 0.5 })
      reveal('.rh-form > *', { trigger: '.rh-form', stagger: 0.1, start: 'top 85%', delay: 0.3 })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      drawOn('.rh-rsvp__diya .rh-draw', { trigger: null, stagger: 0.3, duration: 0.9 })
      gsap.from('.rh-rsvp__flame', { opacity: 0, scale: 0.3, transformOrigin: '50% 100%', duration: 0.8, delay: 0.9, ease: 'back.out(2)' })
      reveal('.rh-rsvp__thanks > :not(svg)', { trigger: null, stagger: 0.15, delay: 0.4 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="rh-section rh-rsvp" aria-label="RSVP">
      <div className="rh-rsvp__tableau rh-depth" data-depth="-0.03">
        <img src={tableauSrc} alt="" width={1000} height={591} loading="lazy" decoding="async" />
      </div>
      <div className="rh-section__inner">
        <div className="rh-rsvp__head">
          <p className="rh-rsvp__eyebrow rh-deva" lang="hi">स्वागतम् · स्नेह निमंत्रण</p>
          <h2 className="rh-title">Your Presence is Our Blessing</h2>
          <p className="rh-rsvp__lede">
            With kumkum, akshat and fragrant gulabjal at our threshold, our families eagerly await the honour of welcoming you.
          </p>
        </div>

        <div className="rh-sheet">
          {CORNERS.map((c) => (
            <LotusCorner key={c} at={c} />
          ))}
          {sent ? (
            <div className="rh-rsvp__thanks" role="status">
              <svg className="rh-rsvp__diya" viewBox="0 0 80 64" aria-hidden="true">
                <path className="rh-draw" pathLength="1" d="M8 40 C20 58 60 58 72 40 C60 46 20 46 8 40 Z" />
                <path className="rh-draw" pathLength="1" d="M72 40 C76 38 78 35 78 32 C74 34 72 36 70 39" />
                <path className="rh-draw rh-draw--sindoor" pathLength="1" d="M30 56 H50 M34 60 H46" />
                <path className="rh-rsvp__flame" d="M74 8 C78 16 80 20 80 24 C80 28 77 30 74 30 C71 30 68 28 68 24 C68 20 70 16 74 8 Z" />
              </svg>
              <h3 className="rh-rsvp__thanks-title">Dhanyavaad</h3>
              <p className="rh-body">
                {form.attending ? 'Your place at the mandapa awaits. We cannot wait to celebrate with you.' : 'You will be missed, and your blessings will travel with us. Thank you for letting us know.'}
              </p>
            </div>
          ) : (
            <form className="rh-form" onSubmit={submit} noValidate>
              <div className="rh-field">
                <label className="rh-field__label" htmlFor="rh-rsvp-name">Your name</label>
                <input
                  id="rh-rsvp-name"
                  className="rh-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </div>

              <div className="rh-field" role="group" aria-label="Will you attend?">
                <span className="rh-field__label">Will you attend?</span>
                <div className="rh-choice">
                  <button
                    type="button"
                    className={`rh-btn${form.attending === true ? ' is-active' : ''}`}
                    aria-pressed={form.attending === true}
                    onClick={() => update('attending', true)}
                  >
                    Joyfully accept
                  </button>
                  <button
                    type="button"
                    className={`rh-btn${form.attending === false ? ' is-active' : ''}`}
                    aria-pressed={form.attending === false}
                    onClick={() => update('attending', false)}
                  >
                    Regretfully decline
                  </button>
                </div>
              </div>

              {form.attending === true ? (
                <>
                  <div className="rh-field">
                    <label className="rh-field__label" htmlFor="rh-rsvp-guests">Guests</label>
                    <select
                      id="rh-rsvp-guests"
                      className="rh-input"
                      value={form.guestCount}
                      onChange={(e) => update('guestCount', Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rh-field">
                    <label className="rh-field__label" htmlFor="rh-rsvp-diet">Dietary needs</label>
                    <input
                      id="rh-rsvp-diet"
                      className="rh-input"
                      type="text"
                      placeholder="Optional, e.g. Jain, satvik"
                      value={form.dietary}
                      onChange={(e) => update('dietary', e.target.value)}
                    />
                  </div>
                </>
              ) : null}

              {status === 'error' ? (
                <p className="rh-form__error" role="alert">Something went wrong. Please try again.</p>
              ) : null}

              <button type="submit" className="rh-btn rh-btn--seal" disabled={!canSubmit}>
                {status === 'sending' ? 'Sending…' : 'Send your blessing'}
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
    { sprite: 'mogra-bud', motion: 'float', count: 5, size: [10, 16], opacity: [0.45, 0.8], zone: 'margins', color: 'goldDim' },
    { sprite: 'padma-petal', motion: 'drift', count: 5, size: [12, 18], opacity: [0.35, 0.65], zone: 'upper', color: 'lotus' },
  ],
  Divider: RsvpDivider,
}

export default plugin

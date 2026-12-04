/* RSVP — "Be our guest". The welcome of a Malabar home: an attar bottle and a pierced bakhoor
   burner on a carved teak shelf, a thread of oud smoke rising from the burner, and the reply set
   under a cusped teak arch with a hanging lantern, lattice jambs either side. Fields stay calm;
   the answers are small arched niches. Success draws a sealed star and says JazākAllāhu khayran.
   Animation: shelf comes into focus, smoke curls continuously, arch and jambs draw on, lantern
   kindles, fields focus-pull in; on success the star seal draws itself. */

import { useRef } from 'react'
import { gsap, useGSAP, reveal, drawOn, useRsvp, EASE } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import RsvpDivider from './Divider'
import headerSrc from '../../assets/generated/rsvp-attar-header.webp'
import './rsvp.css'

function Smoke() {
  return (
    <svg className="ep-rsvp__smoke" viewBox="0 0 60 120" aria-hidden="true">
      <path className="ep-rsvp__wisp" pathLength="1" d="M30 120 C30 104 22 98 24 86 C26 74 38 70 36 56 C34 44 22 40 26 26 C29 16 38 12 34 0" />
      <path className="ep-rsvp__wisp ep-rsvp__wisp--b" pathLength="1" d="M30 120 C31 108 38 100 35 90 C32 80 22 76 25 62 C28 50 40 46 37 32 C35 22 26 18 28 6" />
    </svg>
  )
}

function Rsvp({ ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)

  useGSAP(
    () => {
      if (ctx.reducedMotion) return
      gsap.from('.ep-rsvp__shelf', { opacity: 0, filter: 'blur(10px)', scale: 0.96, duration: 1.4, ease: EASE.out, clearProps: 'filter', scrollTrigger: { trigger: '.ep-rsvp__shelf', start: 'top 86%', once: true } })
      gsap.utils.toArray<SVGPathElement>('.ep-rsvp__wisp').forEach((wisp, i) => {
        gsap.fromTo(wisp,
          { strokeDashoffset: 1, opacity: 0.85 },
          { strokeDashoffset: -1, opacity: 0, duration: 5.2 + i * 1.3, delay: i * 2.1, ease: 'sine.inOut', repeat: -1 },
        )
      })
      gsap.fromTo('.ep-rsvp__smoke', { rotate: -3 }, { rotate: 3, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% 100%' })

      reveal('.ep-rsvp__head > *', { trigger: '.ep-rsvp__head', stagger: 0.12 })
      drawOn('.ep-rsvp__arch .ep-draw', { trigger: '.ep-rsvp__frame', stagger: 0.12, duration: 1.6 })
      gsap.from('.ep-rsvp__jamb', { clipPath: 'inset(0 0 100% 0)', duration: 1.8, delay: 0.4, ease: EASE.inOut, clearProps: 'clipPath', scrollTrigger: { trigger: '.ep-rsvp__frame', start: 'top 84%', once: true } })
      gsap.from('.ep-rsvp__lamp', { opacity: 0, scale: 0.4, duration: 1.4, delay: 1, ease: EASE.out, scrollTrigger: { trigger: '.ep-rsvp__frame', start: 'top 84%', once: true } })
      gsap.to('.ep-rsvp__lamp', { opacity: 0.6, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 2.4 })
      reveal('.ep-form > *', { trigger: '.ep-form', stagger: 0.1, start: 'top 88%' })
    },
    { scope: ref, dependencies: [ctx.reducedMotion] },
  )

  useGSAP(
    () => {
      if (!sent || ctx.reducedMotion) return
      drawOn('.ep-rsvp__seal .ep-draw', { trigger: null, stagger: 0.25, duration: 1 })
      reveal('.ep-rsvp__thanks > :not(.ep-rsvp__seal)', { trigger: null, stagger: 0.15 })
    },
    { scope: ref, dependencies: [sent, ctx.reducedMotion] },
  )

  return (
    <section ref={ref} className="ep-section ep-rsvp" aria-label="RSVP">
      <div className="ep-section__inner">
        <div className="ep-rsvp__shelf">
          <img src={headerSrc} alt="" width={720} height={321} loading="lazy" decoding="async" />
          {ctx.reducedMotion ? null : <Smoke />}
        </div>

        <div className="ep-rsvp__head">
          <p className="ep-eyebrow">Be our guest</p>
          <h2 className="ep-title">Kindly respond</h2>
          <p className="ep-lede ep-rsvp__lede">Your presence and your duas are the most precious gifts.</p>
        </div>

        <div className="ep-rsvp__frame">
          <svg className="ep-rsvp__arch" viewBox="0 -8 340 108" aria-hidden="true">
            <path className="ep-draw" pathLength="1" d="M6 100 V62 C6 34 80 26 120 18 C140 14 160 10 170 2 C180 10 200 14 220 18 C260 26 334 34 334 62 V100" />
            <path className="ep-draw" pathLength="1" d="M16 100 V64 C16 42 86 34 124 26 C146 22 162 18 170 12 C178 18 194 22 216 26 C254 34 324 42 324 64 V100" />
            <path className="ep-draw" pathLength="1" d="M170 2 L174 -3 L170 -8 L166 -3 Z" />
            <path className="ep-draw" pathLength="1" d="M170 12 V36 M164 36 H176 L180 44 L176 58 H164 L160 44 Z M170 58 V64" />
            <path className="ep-draw" pathLength="1" d="M164 44 H176" />
          </svg>
          <span className="ep-rsvp__lamp" aria-hidden="true" />
          <span className="ep-rsvp__jamb ep-rsvp__jamb--l" aria-hidden="true" />
          <span className="ep-rsvp__jamb ep-rsvp__jamb--r" aria-hidden="true" />

          {sent ? (
            <div className="ep-rsvp__thanks" role="status">
              <svg className="ep-rsvp__seal" viewBox="0 0 72 72" aria-hidden="true">
                <path className="ep-draw" pathLength="1" d="M36 4 L45 14 L59 13 L58 27 L68 36 L58 45 L59 59 L45 58 L36 68 L27 58 L13 59 L14 45 L4 36 L14 27 L13 13 L27 14 Z" />
                <path className="ep-draw" pathLength="1" d="M24 37 L32 45 L48 27" />
              </svg>
              <p className="ep-rsvp__arabic ep-arabic" lang="ar" dir="rtl">جَزَاكُمُ ٱللَّٰهُ خَيْرًا</p>
              <h3 className="ep-title ep-rsvp__thanks-title">JazākAllāhu khayran</h3>
              <p className="ep-body">
                {form.attending ? 'Your place is kept. We cannot wait to welcome you.' : 'You will be missed. Please keep us in your duas.'}
              </p>
            </div>
          ) : (
            <form className="ep-form" onSubmit={submit} noValidate>
              <div className="ep-field">
                <label className="ep-field__label" htmlFor="ep-rsvp-name">Your name</label>
                <input
                  id="ep-rsvp-name"
                  className="ep-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  required
                />
              </div>

              <div className="ep-field" role="group" aria-label="Will you attend?">
                <span className="ep-field__label">Will you attend?</span>
                <div className="ep-niches">
                  <button
                    type="button"
                    className={`ep-niche${form.attending === true ? ' is-active' : ''}`}
                    aria-pressed={form.attending === true}
                    onClick={() => update('attending', true)}
                  >
                    <span className="ep-niche__mark" aria-hidden="true">✦</span>
                    Joyfully accept
                  </button>
                  <button
                    type="button"
                    className={`ep-niche${form.attending === false ? ' is-active' : ''}`}
                    aria-pressed={form.attending === false}
                    onClick={() => update('attending', false)}
                  >
                    <span className="ep-niche__mark" aria-hidden="true">✧</span>
                    With regret, decline
                  </button>
                </div>
              </div>

              {form.attending === true ? (
                <>
                  <div className="ep-field">
                    <label className="ep-field__label" htmlFor="ep-rsvp-guests">Guests</label>
                    <select
                      id="ep-rsvp-guests"
                      className="ep-input"
                      value={form.guestCount}
                      onChange={(e) => update('guestCount', Number(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                  <div className="ep-field">
                    <label className="ep-field__label" htmlFor="ep-rsvp-diet">Dietary needs</label>
                    <input
                      id="ep-rsvp-diet"
                      className="ep-input"
                      type="text"
                      placeholder="Optional"
                      value={form.dietary}
                      onChange={(e) => update('dietary', e.target.value)}
                    />
                  </div>
                </>
              ) : null}

              {status === 'error' ? (
                <p className="ep-form__error" role="alert">Something went wrong. Please try again.</p>
              ) : null}

              <button type="submit" className="ep-send" disabled={!canSubmit}>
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
    { sprite: 'smoke', motion: 'rise', count: 5, size: [18, 30], opacity: [0.12, 0.3], zone: 'upper', color: 'textSoft' },
    { sprite: 'attar', motion: 'float', count: 6, size: [6, 10], opacity: [0.3, 0.7], zone: 'full', color: 'ember' },
  ],
  Divider: RsvpDivider,
}

export default plugin

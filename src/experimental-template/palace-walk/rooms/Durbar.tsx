/* Palace Walk — Room V, the durbar hall. The RSVP, on one alabaster panel. */

import { useId, useRef } from 'react'
import { useGSAP } from '../core/gsap'
import { reveal } from '../core/motion'
import { useRsvp } from '../core/rsvp'
import type { RSVPFormData, WeddingData } from '../core/types'

interface DurbarProps {
  data: WeddingData
  reducedMotion: boolean
  onRsvp?: (response: RSVPFormData) => void | Promise<void>
}

export default function Durbar({ data, reducedMotion, onRsvp }: DurbarProps) {
  const root = useRef<HTMLDivElement>(null)
  const id = useId()
  const { form, update, submit, status, canSubmit, sent } = useRsvp(onRsvp)

  useGSAP(
    () => {
      if (reducedMotion) return
      root.current?.querySelectorAll('.pw-panel, .pw-plaque').forEach((el) => reveal(el, { trigger: el, start: 'top 88%' }))
    },
    { scope: root, dependencies: [reducedMotion] },
  )

  return (
    <div className="pw-durbar" ref={root}>
      <header className="pw-plaque">
        <p className="pw-eyebrow">Durbar Hall</p>
        <h2>Will you join us?</h2>
      </header>

      <div className="pw-panel pw-panel--rsvp">
        {sent ? (
          <div className="pw-rsvp__thanks" role="status">
            <h3>{form.attending ? 'Shukriya' : 'You will be missed'}</h3>
            <p>
              {form.attending
                ? `We look forward to welcoming you, ${form.name.trim()}.`
                : `Thank you for letting us know, ${form.name.trim()}. Please keep ${data.couple.brideName} and ${data.couple.groomName} in your duas.`}
            </p>
          </div>
        ) : (
          <form className="pw-rsvp" onSubmit={submit} noValidate>
            <label className="pw-field" htmlFor={`${id}-name`}>
              <span>Your name</span>
              <input
                id={`${id}-name`}
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                required
              />
            </label>

            <fieldset className="pw-choice">
              <legend>Will you attend?</legend>
              <label>
                <input
                  type="radio"
                  name={`${id}-attending`}
                  checked={form.attending === true}
                  onChange={() => update('attending', true)}
                />
                <span>Joyfully accept</span>
              </label>
              <label>
                <input
                  type="radio"
                  name={`${id}-attending`}
                  checked={form.attending === false}
                  onChange={() => update('attending', false)}
                />
                <span>Regretfully decline</span>
              </label>
            </fieldset>

            {form.attending && (
              <>
                <label className="pw-field" htmlFor={`${id}-guests`}>
                  <span>Guests, including you</span>
                  <select
                    id={`${id}-guests`}
                    value={form.guestCount}
                    onChange={(e) => update('guestCount', Number(e.target.value))}
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="pw-field" htmlFor={`${id}-dietary`}>
                  <span>Dietary notes (optional)</span>
                  <input
                    id={`${id}-dietary`}
                    type="text"
                    value={form.dietary}
                    onChange={(e) => update('dietary', e.target.value)}
                  />
                </label>
              </>
            )}

            <button type="submit" className="pw-btn pw-btn--solid" disabled={!canSubmit}>
              {status === 'sending' ? 'Sending…' : 'Send reply'}
            </button>
            {status === 'error' && (
              <p className="pw-rsvp__error" role="alert">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  )
}

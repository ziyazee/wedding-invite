import { useState } from 'react'
import type { FormEvent } from 'react'
import { saveOrderRsvp } from '../../invitations/rsvp'
import type { RsvpTarget } from '../../invitations/rsvp'
import rsvpCSS from './TimelessRsvp.css?inline'

const ASSETS = '/templates/timeless-union/assets/'
const lotus = 'M30 3C20 14 20 25 30 35C40 25 40 14 30 3ZM30 35C12 34 7 24 6 14C19 15 27 23 30 35ZM30 35C48 34 53 24 54 14C41 15 33 23 30 35ZM30 35C15 43 5 34 2 27C14 25 23 29 30 35ZM30 35C45 43 55 34 58 27C46 25 37 29 30 35Z'

export function TimelessRsvp({ couple, target }: { couple: string; target?: RsvpTarget }) {
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes')
  const [countInput, setCountInput] = useState('1')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [sent, setSent] = useState(false)
  const count = Number(countInput)
  const validCount = Number.isInteger(count) && count >= 1 && count <= 10

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!target || busy) return
    if (attendance === 'yes' && !validCount) {
      setStatus('Please enter a whole number of guests between 1 and 10.')
      return
    }
    const data = new FormData(event.currentTarget)
    setBusy(true)
    setStatus('Sending…')
    try {
      await saveOrderRsvp(target, {
        name: String(data.get('fullName') || '').trim(),
        attendance,
        count: attendance === 'yes' ? count : 0,
        guests: attendance === 'yes' ? Array.from({ length: count - 1 }, (_, i) => String(data.get(`guest-${i}`) || '').trim()) : [],
        message: String(data.get('message') || '').trim(),
      })
      setSent(true)
      setStatus('Thank you. Your reply has been saved.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="d14-rsvp" data-invite-section="rsvp" id="rsvp" aria-labelledby="d14-rsvp-title">
      <style>{rsvpCSS}</style>
      <div className="d14-rsvp-arch">
        <div className="d14-rsvp-crown">
          <img src={`${ASSETS}rsvp-crown.webp`} width="1200" height="1075" alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <header className="d14-rsvp-head">
            <svg className="d14-rsvp-lotus" viewBox="0 0 60 44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={lotus} /><path d="M20 40h20" /></svg>
            <h2 id="d14-rsvp-title" className="d14-rsvp-title">RSVP</h2>
            <p className="d14-rsvp-eyebrow">The {couple} wedding</p>
            <p className="d14-rsvp-lead">Kindly let us know<br />if you can join us</p>
            <span className="d14-rsvp-rule" aria-hidden="true"><i /></span>
          </header>
        </div>
        <div className="d14-rsvp-body">
          {sent ? (
            <div className="d14-rsvp-thanks" role="status" aria-live="polite">
              <svg viewBox="0 0 60 44" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={lotus} /><path d="M20 40h20" /></svg>
              <p>{status}</p>
            </div>
          ) : (
            <form className="d14-rsvp-form" onSubmit={submit}>
              <fieldset className="d14-rsvp-choice">
                <legend>Will you attend?</legend>
                <label className={attendance === 'yes' ? 'is-on' : ''}>
                  <input type="radio" name="attendance" value="yes" checked={attendance === 'yes'} onChange={() => setAttendance('yes')} />
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11Z" /></svg>
                  <span>Yes, I’ll be there</span>
                </label>
                <label className={attendance === 'no' ? 'is-on' : ''}>
                  <input type="radio" name="attendance" value="no" checked={attendance === 'no'} onChange={() => setAttendance('no')} />
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c-4 3-4 7 0 10 4-3 4-7 0-10ZM12 13c-5-1-7-4-7-7 4 0 6 3 7 7ZM12 13c5-1 7-4 7-7-4 0-6 3-7 7ZM8 20h8" /></svg>
                  <span>Sorry, I can’t</span>
                </label>
              </fieldset>
              <div className={`d14-rsvp-row${attendance === 'yes' ? '' : ' is-single'}`}>
                <label className="d14-rsvp-field"><span>Full name</span>
                  <input name="fullName" autoComplete="name" required maxLength={120} />
                </label>
                {attendance === 'yes' && <label className="d14-rsvp-field"><span>Guests</span>
                  <input type="number" inputMode="numeric" min={1} max={10} step={1} required value={countInput} onChange={e => setCountInput(e.target.value)} />
                </label>}
              </div>
              {attendance === 'yes' && validCount && count > 1 && <div className="d14-rsvp-guests">
                {Array.from({ length: count - 1 }, (_, i) => (
                  <label className="d14-rsvp-field" key={i}><span>Guest {i + 2} name</span>
                    <input name={`guest-${i}`} required maxLength={120} />
                  </label>
                ))}
              </div>}
              <label className="d14-rsvp-field"><span>Message <em>(optional)</em></span>
                <textarea name="message" rows={2} maxLength={1000} />
              </label>
              <button className="d14-rsvp-submit" type="submit" disabled={!target || busy}><i aria-hidden="true" /><span>{busy ? 'Sending…' : 'Send RSVP'}</span><i aria-hidden="true" /></button>
              <p className="d14-rsvp-note">{target ? 'Your reply will be shared with the hosts.' : 'Preview only. Guests reply from the published invitation.'}</p>
              <p className="d14-rsvp-status" role="status" aria-live="polite">{status}</p>
            </form>
          )}
        </div>
        <img className="d14-rsvp-base" src={`${ASSETS}rsvp-base.webp`} width="1200" height="570" alt="" aria-hidden="true" loading="lazy" decoding="async" />
      </div>
    </section>
  )
}

import { useState } from 'react'
import type { FormEvent } from 'react'
import { saveOrderRsvp } from '../../invitations/rsvp'
import type { RsvpTarget } from '../../invitations/rsvp'
import Card, { T } from './CrimsonCard'

/** Crimson Scroll's own reply card. Standard field set (name, attendance, party
 * size, message) so replies stay uniform with every other template; all four
 * map 1:1 onto `order_rsvps`. Count-only: template 30 is registered in
 * `rsvp_count_only_template()`. The source design had no reply form. */
const MAX_PARTY = 20

export default function CrimsonRsvp({ target }: { target?: RsvpTarget }) {
  const [name, setName] = useState('')
  const [attending, setAttending] = useState<boolean | null>(null)
  const [partySize, setPartySize] = useState('1')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [sent, setSent] = useState(false)

  const party = Number(partySize)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!target || busy) return
    if (!name.trim()) { setStatus('Please enter your name.'); return }
    if (attending === null) { setStatus('Please tell us whether you can attend.'); return }
    if (attending && (!Number.isInteger(party) || party < 1 || party > MAX_PARTY)) {
      setStatus(`Please enter a party size between 1 and ${MAX_PARTY}.`)
      return
    }
    setBusy(true); setStatus('Sending…')
    try {
      await saveOrderRsvp(target, {
        name: name.trim(),
        attendance: attending ? 'yes' : 'no',
        count: attending ? party : 0,
        guests: [],
        message: message.trim(),
      })
      setSent(true)
      setStatus('')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Please try again.')
    } finally { setBusy(false) }
  }

  return (
    <Card section="reply" id="rsvp" labelField="reply.label" label="KINDLY RESPOND">
      {sent ? (
        <T as="p" field="reply.thanks" label="Reply · thanks" className="cs-quote">
          {`Jazakallahu khair, ${name.trim() || 'friend'}. Your reply has been saved.`}
        </T>
      ) : (
        <form onSubmit={submit} noValidate className="cs-form">
          <label className="cs-field-label" htmlFor="cs-name">Your name</label>
          <input id="cs-name" name="fullName" type="text" maxLength={80} value={name} autoComplete="name"
            onChange={event => setName(event.target.value)} className="cs-input" />

          <fieldset className="cs-choices">
            <legend className="cs-field-label">Will you attend?</legend>
            {([true, false] as const).map(value => (
              <label key={String(value)} className={`cs-choice${attending === value ? ' is-on' : ''}`}>
                <input type="radio" name="attending" checked={attending === value} onChange={() => setAttending(value)} />
                <span>{value ? 'Joyfully accepts' : 'Regretfully declines'}</span>
              </label>
            ))}
          </fieldset>

          {attending && (
            <>
              <label className="cs-field-label" htmlFor="cs-party">Number in your party</label>
              <input id="cs-party" type="number" inputMode="numeric" min={1} max={MAX_PARTY} value={partySize}
                onChange={event => setPartySize(event.target.value)} className="cs-input cs-input-number" />
            </>
          )}

          <label className="cs-field-label" htmlFor="cs-message">A message for the couple</label>
          <textarea id="cs-message" name="message" rows={3} maxLength={500} value={message}
            onChange={event => setMessage(event.target.value)} className="cs-input" />

          <button type="submit" disabled={busy || !target} className="cs-cal-btn cs-go-btn cs-send">
            {busy ? 'Sending…' : 'Send reply'}
          </button>
          {!target && <p className="cs-note">Not sent: this is the demo.</p>}
          {status && !busy && <p className="cs-note" role="status">{status}</p>}
        </form>
      )}
    </Card>
  )
}

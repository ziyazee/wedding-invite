import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { saveOrderRsvp } from '../../invitations/rsvp'
import type { RsvpTarget } from '../../invitations/rsvp'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import { EditableText } from '../../invitations/components/EditableText'
import { DARWAZA_TEMPLATE } from './darwazaData'

/** Darwaza's own reply form. Standard field set (name, attendance, party size,
 * message) so replies stay uniform with every other template; all four map 1:1
 * onto `order_rsvps`. Count-only: template 29 is registered in
 * `rsvp_count_only_template()`. */
const MAX_PARTY = 20

export default function DarwazaRsvp({ target, shell }: { target?: RsvpTarget; shell: (children: ReactNode) => ReactNode }) {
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
    <InvitationSection as="section" data-invite-section="reply" id="rsvp" className="dw-section">
      {shell(
        <>
          <EditableText as="p" textId={`t${DARWAZA_TEMPLATE}.reply.eyebrow`} label="Reply · eyebrow" className="dw-eyebrow">
            Kindly Respond
          </EditableText>
          <EditableText as="h2" textId={`t${DARWAZA_TEMPLATE}.reply.title`} label="Reply · title" className="dw-h2 dw-h2-md">
            RSVP
          </EditableText>
          <div className="dw-rule" aria-hidden="true"><span /><b>❁</b><span /></div>

          {sent ? (
            <p className="dw-reply-done" role="status">
              {`Jazakallahu khair, ${name.trim() || 'friend'}. Your reply has been saved.`}
            </p>
          ) : (
            <form onSubmit={submit} noValidate className="dw-form">
              <label className="dw-label" htmlFor="dw-name">Your name</label>
              <input id="dw-name" name="fullName" type="text" maxLength={80} value={name} autoComplete="name"
                onChange={event => setName(event.target.value)} className="dw-input" />

              <fieldset className="dw-choices">
                <legend className="dw-label">Will you attend?</legend>
                {([true, false] as const).map(value => (
                  <label key={String(value)} className={`dw-choice ${attending === value ? 'is-on' : ''}`}>
                    <input type="radio" name="attending" checked={attending === value} onChange={() => setAttending(value)} />
                    <span>{value ? 'Joyfully accepts' : 'Regretfully declines'}</span>
                  </label>
                ))}
              </fieldset>

              {attending && (
                <>
                  <label className="dw-label" htmlFor="dw-party">Number in your party</label>
                  <input id="dw-party" type="number" inputMode="numeric" min={1} max={MAX_PARTY} value={partySize}
                    onChange={event => setPartySize(event.target.value)} className="dw-input dw-input-number" />
                </>
              )}

              <label className="dw-label" htmlFor="dw-message">A message for the couple</label>
              <textarea id="dw-message" name="message" rows={3} maxLength={500} value={message}
                onChange={event => setMessage(event.target.value)} className="dw-input" />

              <button type="submit" disabled={busy || !target} className="dw-btn dw-send">
                {busy ? 'Sending…' : 'Send reply'}
              </button>
              {!target && <p className="dw-note">Not sent: this is the demo.</p>}
              {status && !busy && <p className="dw-note" role="status">{status}</p>}
            </form>
          )}
        </>,
      )}
    </InvitationSection>
  )
}

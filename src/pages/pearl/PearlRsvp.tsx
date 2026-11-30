import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { saveOrderRsvp } from '../../invitations/rsvp'
import type { RsvpTarget } from '../../invitations/rsvp'
import { InvitationSection } from '../../invitations/components/InvitationSection'
import { EditableText } from '../../invitations/components/EditableText'
import { parseDate, txt } from './pearlFields'
import type { PearlFields } from './pearlFields'
import { unit } from './pearlFit'

/** Pearl's own reply form.
 *
 * Markup and styling are Pearl's alone — no visual component is shared with the
 * other templates. The *field set* is the repo standard, matching Bloom, Raabta
 * and Tajmahal: name, attendance, party size, message. Those map straight onto
 * `order_rsvps`, so `message` holds nothing but the guest's actual message.
 *
 * The source design also asked for a reply per ceremony and a contact; both
 * were dropped deliberately to keep every template's replies uniform. Do not
 * reintroduce them without a column to store them in. */

const TEMPLATE = 19
const MAX_PARTY = 20

export default function PearlRsvp({ data, target, open }: {
  data: PearlFields
  target?: RsvpTarget
  /** Collapsed until the Respond section's "RSVP now" button opens it. */
  open: boolean
}) {
  const [name, setName] = useState('')
  const [attending, setAttending] = useState<boolean | null>(null)
  const [partySize, setPartySize] = useState('1')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [sent, setSent] = useState(false)
  const nameField = useRef<HTMLInputElement>(null)

  // Opening from the Respond button scrolls here; move focus to the first field
  // so keyboard and screen-reader users land in the form too.
  useEffect(() => {
    if (open && !sent) nameField.current?.focus({ preventScroll: true })
  }, [open, sent])

  const party = Number(partySize)
  const deadline = parseDate(data.rsvp_deadline)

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
        // Pearl asks for a party size, never for individual names. The RPC
        // accepts that because template 19 is registered count-only.
        guests: [],
        message: txt(message),
      })
      setSent(true)
      setStatus('Thank you. Your reply has been saved.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Please try again.')
    } finally { setBusy(false) }
  }

  return (
    <InvitationSection
      as="section"
      data-invite-section="reply"
      id="rsvp"
      className={`cd-fit pl-reply relative isolate ${open || sent ? '' : 'pl-reply-collapsed'}`}
    >
      {/* Mounted even while collapsed so `#rsvp` stays a valid scroll target;
          it carries no height or content until the Respond button opens it. */}
      {(open || sent) && <div className="pl-reply-inner">
        <EditableText
          as="h2"
          textId={`t${TEMPLATE}.reply.title`}
          label="Reply · title"
          className="pl-script pl-respond-word block text-center"
          style={{ fontSize: unit(148), lineHeight: 1 }}
        >
          Kindly respond
        </EditableText>

        {deadline && (
          <EditableText
            as="p"
            textId={`t${TEMPLATE}.reply.deadline`}
            label="Reply · deadline"
            className="pl-e pl-delighted block text-center"
            style={{ fontSize: unit(30), lineHeight: 1.4, letterSpacing: '0.18em', paddingLeft: '0.18em', marginTop: unit(10) }}
          >
            {`Please reply by ${deadline.day}${deadline.ord} ${deadline.month} ${deadline.year}`}
          </EditableText>
        )}

        {sent ? (
          <p className="pl-base pl-guest-body pl-reply-done" role="status">
            {`Thank you, ${name.trim() || 'friend'}. Your reply has been saved.`}
          </p>
        ) : (
          <form onSubmit={submit} noValidate className="pl-reply-form">
            <label className="pl-reply-label" htmlFor="pearl-name">Your name</label>
            <input
              ref={nameField}
              id="pearl-name"
              name="fullName"
              type="text"
              maxLength={80}
              value={name}
              onChange={event => setName(event.target.value)}
              className="pl-reply-input"
              autoComplete="name"
            />

            <fieldset className="pl-reply-event">
              <legend className="pl-reply-legend">Will you attend?</legend>
              <div className="pl-reply-choices">
                {([true, false] as const).map(value => (
                  <label key={String(value)} className="pl-reply-choice">
                    <input
                      type="radio"
                      name="attending"
                      checked={attending === value}
                      onChange={() => setAttending(value)}
                    />
                    <span>{value ? 'Joyfully accepts' : 'Regretfully declines'}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {attending && (
              <>
                <label className="pl-reply-label" htmlFor="pearl-party">Number in your party</label>
                <input
                  id="pearl-party"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={MAX_PARTY}
                  value={partySize}
                  onChange={event => setPartySize(event.target.value)}
                  className="pl-reply-input pl-reply-number"
                />
              </>
            )}

            <label className="pl-reply-label" htmlFor="pearl-message">A message for the couple</label>
            <textarea
              id="pearl-message"
              name="message"
              rows={3}
              maxLength={500}
              value={message}
              onChange={event => setMessage(event.target.value)}
              className="pl-reply-input"
            />

            <button type="submit" disabled={busy || !target} className="pl-pill pl-reply-send">
              <span>{busy ? 'Sending…' : 'Send reply'}</span>
            </button>

            {!target && <p className="pl-reply-note">Not sent: this is the demo.</p>}
            {status && !busy && <p className="pl-reply-note" role="status">{status}</p>}
          </form>
        )}
      </div>}
    </InvitationSection>
  )
}

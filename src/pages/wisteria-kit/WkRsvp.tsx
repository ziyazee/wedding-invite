import { useState } from 'react'
import type { FormEvent } from 'react'
import { EditableText } from '../../invitations/components/EditableText'
import { saveOrderRsvp } from '../../invitations/rsvp'
import type { RsvpTarget } from '../../invitations/rsvp'

interface WkRsvpProps {
  tid: 't31' | 't32'
  rsvpTarget?: RsvpTarget
  envelope: string
  eyebrow: string
  heading: string
  sub: string
  namePlaceholder: string
  notePlaceholder: string
  yesThanks: string
  noThanks: string
}

export default function WkRsvp({
  tid,
  rsvpTarget,
  envelope,
  eyebrow,
  heading,
  sub,
  namePlaceholder,
  notePlaceholder,
  yesThanks,
  noThanks,
}: WkRsvpProps) {
  const [name, setName] = useState('')
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes')
  const [countText, setCountText] = useState('1')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const [error, setError] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const cleanName = name.trim()
    if (!cleanName) {
      setError('Please enter your name.')
      setStatus('error')
      return
    }
    const parsedCount = attendance === 'yes' ? Number.parseInt(countText.trim(), 10) : 0
    if (attendance === 'yes' && (!Number.isFinite(parsedCount) || parsedCount < 1 || parsedCount > 20)) {
      setError('Please enter a party size between 1 and 20.')
      setStatus('error')
      return
    }
    if (!rsvpTarget) {
      setStatus('saved')
      setError('')
      return
    }
    setStatus('saving')
    setError('')
    try {
      await saveOrderRsvp(rsvpTarget, {
        name: cleanName,
        attendance,
        count: attendance === 'yes' ? parsedCount : 0,
        guests: [],
        message: message.trim(),
      })
      setStatus('saved')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Your reply could not be saved.')
      setStatus('error')
    }
  }

  return (
    <div className="wk-rsvp">
      <img className="wk-rsvp-envelope wk-float" src={envelope} alt="" aria-hidden="true" draggable={false} />
      <EditableText as="p" textId={`${tid}.reply.eyebrow`} label="Eyebrow · RSVP" className="wk-eyebrow">
        {eyebrow}
      </EditableText>
      <EditableText as="h2" textId={`${tid}.reply.heading`} label="Heading · RSVP" className="wk-h2">
        {heading}
      </EditableText>
      <EditableText as="p" textId={`${tid}.reply.sub`} label="Subtitle · RSVP" className="wk-lead">
        {sub}
      </EditableText>

      {status === 'saved' ? (
        <div className="wk-rsvp-thanks" role="status">
          <p className="wk-rsvp-thanks-title">Thank you, {name.trim()}</p>
          <p className="wk-lead">{attendance === 'yes' ? yesThanks : noThanks}</p>
          <button type="button" className="wk-btn wk-btn-ghost" onClick={() => setStatus('idle')}>
            Update response
          </button>
        </div>
      ) : (
        <form className="wk-rsvp-form" onSubmit={handleSubmit} noValidate>
          <label className="wk-field">
            <span>Your full name</span>
            <input
              type="text"
              maxLength={80}
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={namePlaceholder}
            />
          </label>

          <fieldset className="wk-attend">
            <legend>Will you attend?</legend>
            <div className="wk-attend-grid">
              <button
                type="button"
                className={`wk-choice${attendance === 'yes' ? ' is-on' : ''}`}
                aria-pressed={attendance === 'yes'}
                onClick={() => setAttendance('yes')}
              >
                Joyfully accepts
              </button>
              <button
                type="button"
                className={`wk-choice${attendance === 'no' ? ' is-on' : ''}`}
                aria-pressed={attendance === 'no'}
                onClick={() => setAttendance('no')}
              >
                Regretfully declines
              </button>
            </div>
          </fieldset>

          {attendance === 'yes' && (
            <label className="wk-field">
              <span>Number in your party</span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={20}
                value={countText}
                onChange={e => setCountText(e.target.value)}
              />
            </label>
          )}

          <label className="wk-field">
            <span>A note for the couple (optional)</span>
            <textarea
              rows={3}
              maxLength={500}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder={notePlaceholder}
            />
          </label>

          {status === 'error' && error && (
            <p className="wk-rsvp-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="wk-btn wk-btn-solid wk-btn-wide" disabled={status === 'saving'}>
            {status === 'saving' ? 'Sending response…' : 'Send RSVP'}
          </button>
        </form>
      )}
    </div>
  )
}

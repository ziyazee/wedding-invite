import { useRef } from 'react'
import { gsap, useGSAP, useRsvp } from '../../core'
import type { SectionPlugin, SectionProps } from '../../core'
import vessel from '../../assets/generated/rsvp-vessel.webp'
import RsvpDivider from './Divider'
import './rsvp.css'

function Rsvp({ ctx }: SectionProps) {
  const ref = useRef<HTMLElement>(null)
  const { form, update, submit, status, canSubmit, sent } = useRsvp(ctx.onRsvp)
  useGSAP(() => {
    if (ctx.reducedMotion) return
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, once: true, start: 'top 85%' } })
    tl.from('.an-reply__vessel', { opacity: 0, scale: 0.94, duration: 1.1 })
      .from('.an-reply__head', { opacity: 0, duration: 0.8 }, 0.25)
      .from('.an-reply__rule', { scaleX: 0, duration: 0.9 }, 0.38)
  }, { scope: ref, dependencies: [ctx.reducedMotion], revertOnUpdate: true })

  return (
    <section ref={ref} className="an-section an-reply" aria-labelledby="an-reply-title">
      <div className="an-section__inner">
        <img className="an-reply__vessel" src={vessel} loading="lazy" alt="" />
        <header className="an-reply__head">
          <p>RSVP</p>
          <h2 id="an-reply-title">Will you join us?</h2>
        </header>
        <div className="an-reply__rule" aria-hidden="true" />
        {sent ? (
          <div className="an-reply__thanks" role="status">
            <h3>Thank you, {form.name.trim()}.</h3>
            <p>{form.attending ? 'We look forward to welcoming you to our table.' : 'You will be in our thoughts on the day.'}</p>
          </div>
        ) : (
          <form className="an-reply__form" onSubmit={submit}>
            <label>Your name
              <input name="guestName" autoComplete="name" value={form.name} required onChange={e => update('name', e.target.value)} />
            </label>
            <fieldset className="an-reply__attendance">
              <legend>Attendance</legend>
              <label><input type="radio" name="attendance" required checked={form.attending === true} onChange={() => update('attending', true)} />Joyfully accept</label>
              <label><input type="radio" name="attendance" required checked={form.attending === false} onChange={() => update('attending', false)} />Regretfully decline</label>
            </fieldset>
            {form.attending && <>
              <label>Number attending
                <select value={form.guestCount} onChange={e => update('guestCount', Number(e.target.value))}>
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
              <label>Dietary needs (optional)
                <input name="dietary" value={form.dietary} onChange={e => update('dietary', e.target.value)} />
              </label>
            </>}
            {status === 'error' && <p role="alert">Your reply could not be sent. Please try again.</p>}
            <button disabled={!canSubmit} type="submit">{status === 'sending' ? 'Sending…' : 'Send RSVP'}</button>
          </form>
        )}
      </div>
    </section>
  )
}

const plugin: SectionPlugin = {
  id: 'rsvp',
  Component: Rsvp,
  particles: [
    { sprite: 'brass', motion: 'twinkle', count: 4, size: [8, 16], opacity: [0.1, 0.4], zone: 'margins', color: 'goldDeep' },
  ],
  Divider: RsvpDivider,
}
export default plugin

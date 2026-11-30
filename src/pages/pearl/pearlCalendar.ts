import type { PearlFields } from './pearlFields'
import { activeEvents, evField, txt } from './pearlFields'

const EVENT_HOURS = 3

const escape = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')

const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

/** Downloads one .ics holding every active celebration, which phones open
 * straight into their calendar app. */
export function downloadPearlCalendar(data: PearlFields) {
  const couple = [txt(data.bride_name), txt(data.groom_name)].filter(Boolean).join(' & ')
  const events = activeEvents(data).flatMap(event => {
    const date = txt(data[event.date])
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return []
    const time = txt(evField(data, event, 'time'))
    const title = txt(evField(data, event, 'title'))
    const location = [txt(evField(data, event, 'venue')), txt(evField(data, event, 'address'))].filter(Boolean).join(', ')
    let when: string[]
    if (/^\d{2}:\d{2}$/.test(time)) {
      const start = new Date(`${date}T${time}:00${data.offset}`)
      if (Number.isNaN(start.getTime())) return []
      when = [`DTSTART:${stamp(start)}`, `DTEND:${stamp(new Date(start.getTime() + EVENT_HOURS * 3600_000))}`]
    } else {
      const next = new Date(`${date}T12:00:00Z`)
      next.setUTCDate(next.getUTCDate() + 1)
      when = [`DTSTART;VALUE=DATE:${date.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${next.toISOString().slice(0, 10).replace(/-/g, '')}`]
    }
    return [
      'BEGIN:VEVENT',
      `UID:${crypto.randomUUID()}@shaadiinvites`,
      `DTSTAMP:${stamp(new Date())}`,
      ...when,
      `SUMMARY:${escape([couple, title].filter(Boolean).join(' — '))}`,
      ...(location ? [`LOCATION:${escape(location)}`] : []),
      'END:VEVENT',
    ]
  })
  if (!events.length) return

  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shaadi Invites//Pearl//EN', 'CALSCALE:GREGORIAN', ...events, 'END:VCALENDAR', '']
  const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'wedding.ics'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

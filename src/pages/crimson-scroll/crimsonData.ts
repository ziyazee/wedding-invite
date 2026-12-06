import type { InvitationData } from '../../invitations/model'

export const CRIMSON_TEMPLATE = 30
export const ART = '/templates/crimson-scroll/'
export const BACKDROP = `${ART}crimson-scroll-bg.jpg`

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const EVENT_HOURS = 3

type Parts = { weekday: string; day: number; month: string; monthNo: number; year: number }

/** `YYYY-MM-DD` -> display parts. UTC keeps the day stable in every viewer zone. */
function parseDate(value: string | undefined): Parts | null {
  const [year, month, day] = String(value ?? '').split('-').map(Number)
  if (!year || !month || !day || month > 12) return null
  const weekday = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' })
  return { weekday, day, month: MONTHS[month - 1], monthNo: month, year }
}

/** "Saturday, 9 January 2027" */
export const longDate = (value: string | undefined) => {
  const date = parseDate(value)
  return date ? `${date.weekday}, ${date.day} ${date.month} ${date.year}` : ''
}

/** "SATURDAY, 9 JANUARY 2027" */
export const heroDate = (value: string | undefined) => longDate(value).toUpperCase()

/** "09 · 01 · 2027" */
export const dotDate = (value: string | undefined) => {
  const date = parseDate(value)
  const pad = (n: number) => String(n).padStart(2, '0')
  return date ? `${pad(date.day)} · ${pad(date.monthNo)} · ${date.year}` : ''
}

/** ["Saturday,", "9 January 2027"] — the two lines under the scratch foil. */
export const scratchLines = (value: string | undefined): [string, string] => {
  const date = parseDate(value)
  return date ? [`${date.weekday},`, `${date.day} ${date.month} ${date.year}`] : ['', '']
}

export const formatClock = (value: string | undefined) => {
  const [hour, minute] = String(value ?? '').split(':').map(Number)
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return value ?? ''
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`
}

export function eventEpoch(date: string | undefined, time: string | undefined, offset: string) {
  const parsed = Date.parse(`${date}T${time || '00:00'}:00${offset || '+00:00'}`)
  return Number.isFinite(parsed) ? parsed : NaN
}

export type CsEvent = {
  key: string
  title: string
  date: string
  time: string
  timeText: string
  venue: string
  address: string
  map: string
  /** Calendar window, epoch ms (NaN when the date is unusable). */
  start: number
  end: number
}

/** The celebrations this order has. An order with none shows one, built from
 * its main details, so a single-event order is still complete. */
export function crimsonEvents(details: InvitationData): CsEvent[] {
  const source = details.events.length
    ? details.events
    : [{ id: 'wedding', title: 'Nikah Ceremony', date: details.date, time: details.time, timeText: details.timeText, venue: details.venue, address: details.address, map: details.map }]
  return source.slice(0, 5).map((event, index) => {
    const date = event.date || details.date
    const time = event.time || ''
    const start = eventEpoch(date, time || '10:00', details.offset)
    return {
      key: event.id || String(index + 1),
      title: event.title || 'Celebration',
      date,
      time,
      timeText: event.timeText || (time ? formatClock(time) : ''),
      venue: event.venue || '',
      address: event.address || '',
      map: event.map || '',
      start,
      end: start + EVENT_HOURS * 3600_000,
    }
  })
}

const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const place = (event: CsEvent) => [event.venue, event.address].filter(Boolean).join(', ')

export function googleCalendarUrl(event: CsEvent, couple: string) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} of ${couple}`,
    dates: `${stamp(event.start)}/${stamp(event.end)}`,
    details: `You are warmly invited to the ${event.title} of ${couple}.`,
    location: place(event),
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

const icsEscape = (value: string) => value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')

/** A one-event .ics as a data URL, which iPhones and Macs open in Calendar. */
export function icsDataUrl(event: CsEvent, couple: string) {
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Shaadi Invites//Crimson Scroll//EN', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.key}-${event.start}@shaadiinvites`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(event.start)}`,
    `DTEND:${stamp(event.end)}`,
    `SUMMARY:${icsEscape(`${event.title} of ${couple}`)}`,
    ...(place(event) ? [`LOCATION:${icsEscape(place(event))}`] : []),
    'END:VEVENT', 'END:VCALENDAR', '',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}

export const isApple = () =>
  typeof navigator !== 'undefined' && (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) || navigator.platform === 'MacIntel')

export const directionsUrl = (event: CsEvent) =>
  event.map || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place(event))}`

export const embedUrl = (event: CsEvent) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(place(event))}&z=15&output=embed`

export const hasPlace = (event: CsEvent) => !!(event.venue || event.address)

/** Lines of a stacked family block joined for one display line. */
export const joinLines = (value: string | undefined, glue = ', ') =>
  String(value ?? '').split('\n').map(line => line.trim()).filter(Boolean).join(glue)

export const digits = (value: string | undefined) => String(value ?? '').replace(/[^\d+]/g, '')

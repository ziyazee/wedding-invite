import type { InvitationData } from '../../invitations/model'
import { mapURL } from '../../invitations/model'

export const DARWAZA_TEMPLATE = 29
export const ART = '/templates/darwaza/'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export type DwDate = { weekday: string; day: number; month: string; monthNo: number; year: number }

/** `YYYY-MM-DD` -> display parts. UTC keeps the day stable in every viewer zone. */
export function parseDate(value: string | undefined): DwDate | null {
  const [year, month, day] = String(value ?? '').split('-').map(Number)
  if (!year || !month || !day || month > 12) return null
  const weekday = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' })
  return { weekday, day, month: MONTHS[month - 1], monthNo: month, year }
}

export const longDate = (value: string | undefined) => {
  const date = parseDate(value)
  return date ? `${date.weekday}, ${date.day} ${date.month} ${date.year}` : ''
}

/** "27 · 12 · 2026" */
export const dotDate = (value: string | undefined) => {
  const date = parseDate(value)
  const pad = (n: number) => String(n).padStart(2, '0')
  return date ? `${pad(date.day)} · ${pad(date.monthNo)} · ${date.year}` : ''
}

export const formatClock = (value: string | undefined) => {
  const [hour, minute] = String(value ?? '').split(':').map(Number)
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return value ?? ''
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}

export function eventEpoch(date: string | undefined, time: string | undefined, offset: string) {
  const parsed = Date.parse(`${date}T${time || '00:00'}:00${offset || '+00:00'}`)
  return Number.isFinite(parsed) ? parsed : NaN
}

export type DwEvent = {
  key: string
  title: string
  date: string
  time: string
  timeText: string
  note: string
  venue: string
  address: string
  map: string
}

/** The celebrations this order actually has. An order with none shows one,
 * built from its main details, so a single-event order is still complete. */
export function darwazaEvents(details: InvitationData): DwEvent[] {
  const source = details.events.length
    ? details.events
    : [{ id: 'nikah', title: 'Nikah', date: details.date, time: details.time, timeText: details.timeText, venue: details.venue, address: details.address, map: details.map, note: details.weddingNote }]
  return source.slice(0, 5).map((event, index) => ({
    key: event.id || String(index + 1),
    title: event.title || 'Nikah',
    date: event.date || details.date,
    time: event.time || '',
    timeText: event.timeText || (event.time ? formatClock(event.time) : ''),
    note: event.note || '',
    venue: event.venue || '',
    address: event.address || '',
    map: event.venue || event.address || event.map ? mapURL(event.venue, event.address, event.map) : '',
  }))
}

/** Lines of a stacked family block joined for one display line. */
export const joinLines = (value: string | undefined, glue = ' & ') =>
  String(value ?? '').split('\n').map(line => line.trim()).filter(Boolean).join(glue)

export const digits = (value: string | undefined) => String(value ?? '').replace(/[^\d+]/g, '')
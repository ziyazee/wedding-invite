import type { InvitationData } from '../../invitations/model'
import { mapURL } from '../../invitations/model'

/** Pearl is authored against a flat, keyed field set (`<event>_<field>`) rather
 * than the shared InvitationData shape. Keeping that shape intact lets the
 * section components stay a faithful port; `toPearlFields` is the only adapter. */
export type PearlFields = {
  bride_name: string; groom_name: string
  monogram_bride: string; monogram_groom: string
  bride_full_name: string; groom_full_name: string
  cover_intro: string; cover_hint: string
  bride_parents: string; intro_line: string; bride_line: string
  names_joiner: string; groom_parents: string; outro_line: string
  mehndi_title: string; mehndi_subtitle: string; mehndi_date: string; mehndi_time: string
  mehndi_venue: string; mehndi_address: string; mehndi_maps_url: string
  mehndi_dress_code: string; mehndi_notes: string
  nikah_title: string; nikah_subtitle: string; nikah_date: string; nikah_time: string
  nikah_venue: string; nikah_address: string; nikah_maps_url: string
  nikah_dress_code: string; nikah_notes: string
  reception_title: string; reception_subtitle: string; wedding_date: string; reception_time: string
  reception_venue: string; reception_address: string; reception_maps_url: string
  reception_dress_code: string; reception_notes: string
  show_map: boolean; show_guests: boolean; show_bismillah: boolean; show_verse: boolean; show_rsvp: boolean
  guest_title: string; adults_only: string; gifts: string
  info_accommodation: string; info_transport: string; info_photography: string; info_contact: string
  quran_arabic: string; quran_translation: string; quran_reference: string
  closing_title: string; closing_line: string; rsvp_deadline: string
  /** Order time-zone offset; the source design hard-coded Europe/London. */
  offset: string
  /** How many of the three event slots are real. Slots fill in order, so 1 means
   * only the first slot exists and nothing is invented for the others. */
  event_count: number
}

export type PearlEvent = { key: 'mehndi' | 'nikah' | 'reception'; date: keyof PearlFields }

/** Render order and the date field each event reads. Reception intentionally
 * uses `wedding_date`, matching the original field naming. */
export const PEARL_EVENTS: PearlEvent[] = [
  { key: 'mehndi', date: 'mehndi_date' },
  { key: 'nikah', date: 'nikah_date' },
  { key: 'reception', date: 'wedding_date' },
]

/** The events this invitation actually has, in render order. */
export const activeEvents = (data: PearlFields): PearlEvent[] =>
  PEARL_EVENTS.slice(0, Math.max(1, Math.min(PEARL_EVENTS.length, data.event_count ?? PEARL_EVENTS.length)))

export const PEARL_DEFAULTS: PearlFields = {
  bride_name: 'Hafsa',
  groom_name: 'Farhan',
  monogram_bride: '',
  monogram_groom: '',
  bride_full_name: 'Hafsa',
  groom_full_name: 'Farhan',
  cover_intro: 'The wedding reception of',
  cover_hint: 'Scroll down to explore',
  bride_parents: '',
  intro_line: '',
  bride_line: '',
  names_joiner: '&',
  groom_parents: '',
  outro_line: 'Joyfully invite you to celebrate their\nWedding',
  mehndi_title: 'Mehendi',
  mehndi_subtitle: 'An evening of colour & joy',
  mehndi_date: '2027-09-18',
  mehndi_time: '18:00',
  mehndi_venue: 'The Pearl Pavilion',
  mehndi_address: 'Cambridge',
  mehndi_maps_url: 'https://www.google.com/maps/search/?api=1&query=The%20Pearl%20Pavilion%2C%20Cambridge',
  mehndi_dress_code: 'Colourful traditional attire',
  mehndi_notes: '',
  nikah_title: 'Nikkah',
  nikah_subtitle: 'A sacred beginning',
  nikah_date: '2027-09-19',
  nikah_time: '13:00',
  nikah_venue: 'Cambridge Central Mosque',
  nikah_address: '',
  nikah_maps_url: 'https://www.google.com/maps/search/?api=1&query=Cambridge%20Central%20Mosque',
  nikah_dress_code: 'Modest formal attire',
  nikah_notes: '',
  reception_title: 'Walima',
  reception_subtitle: 'A celebration of love',
  wedding_date: '2027-09-19',
  reception_time: '16:00',
  reception_venue: 'The Grand Hall',
  reception_address: 'Cambridge',
  reception_maps_url: 'https://www.google.com/maps/search/?api=1&query=The%20Grand%20Hall%2C%20Cambridge',
  reception_dress_code: 'Formal or traditional attire',
  reception_notes: '',
  show_map: true,
  show_guests: true,
  show_bismillah: true,
  show_verse: true,
  show_rsvp: false,
  guest_title: 'Guest Information',
  adults_only: 'The Nikkah ceremony is adults only.\nWe kindly request no children.',
  gifts: 'Your presence is the greatest gift.\nHowever, if you wish to honour us with a gift,\na monetary contribution would be warmly appreciated.',
  info_accommodation: '',
  info_transport: '',
  info_photography: '',
  info_contact: '',
  quran_arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً',
  quran_translation: 'And of His signs is that He created for you from yourselves spouses that you may find tranquility in them; and He placed between you affection and mercy.',
  quran_reference: 'Surah Ar-Rum 30:21',
  closing_title: 'Thank You',
  closing_line: 'For joining us on this special day.\nYour presence is the best gift we could receive.',
  rsvp_deadline: '2027-08-20',
  offset: '+01:00',
  event_count: 3,
}

export const txt = (value: unknown) => String(value ?? '').trim()
export const flag = (data: PearlFields, key: keyof PearlFields) => data[key] !== false
export const showBismillah = (data: PearlFields) => data.show_bismillah !== false
export const withDefault = (data: PearlFields, key: keyof PearlFields, fallback: string) => {
  const value = data[key]
  return (typeof value === 'string' && value.trim()) || fallback
}
export const evField = (data: PearlFields, event: PearlEvent, field: string) =>
  data[`${event.key}_${field}` as keyof PearlFields] as string | undefined

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export type PearlDate = { weekday: string; day: number; ord: string; month: string; year: number }

/** `YYYY-MM-DD` -> display parts, or null when unparseable. UTC keeps the day
 * stable regardless of the viewer's zone. */
export function parseDate(value: string | undefined): PearlDate | null {
  const [year, month, day] = String(value ?? '').split('-').map(Number)
  if (!year || !month || !day || month > 12) return null
  const weekday = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' })
  const ord = day % 10 === 1 && day !== 11 ? 'st' : day % 10 === 2 && day !== 12 ? 'nd' : day % 10 === 3 && day !== 13 ? 'rd' : 'th'
  return { weekday, day, ord, month: MONTHS[month - 1], year }
}

export const formatClock = (value: string | undefined) => {
  const [hour, minute] = String(value ?? '').split(':').map(Number)
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return value ?? ''
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}

/** Absolute epoch for a local date/time at the order's UTC offset. */
export function eventEpoch(date: string | undefined, time: string | undefined, offset: string) {
  const parsed = Date.parse(`${date}T${time || '00:00'}:00${offset}`)
  return Number.isFinite(parsed) ? parsed : NaN
}

/** Earliest of the three ceremonies, used by the countdown. */
export function firstEvent(data: PearlFields): { wedding_date?: string; ceremony_time?: string } {
  return activeEvents(data)
    .map(event => ({ wedding_date: data[event.date] as string, ceremony_time: evField(data, event, 'time') }))
    .filter(entry => parseDate(entry.wedding_date))
    .sort((a, b) => `${a.wedding_date}T${a.ceremony_time ?? ''}` < `${b.wedding_date}T${b.ceremony_time ?? ''}` ? -1 : 1)[0] ?? {}
}

/** "18–19 September 2027", collapsing shared month/year like the original. */
export function dateRange(data: PearlFields, separator = '–') {
  const dates = activeEvents(data).map(event => data[event.date] as string).filter(value => parseDate(value)).sort()
  if (!dates.length) return ''
  const first = parseDate(dates[0])!
  const last = parseDate(dates.at(-1)!)!
  if (dates[0] === dates.at(-1)) return `${first.day} ${first.month} ${first.year}`
  if (first.year !== last.year) return `${first.day} ${first.month} ${first.year} – ${last.day} ${last.month} ${last.year}`
  if (first.month !== last.month) return `${first.day} ${first.month} – ${last.day} ${last.month} ${last.year}`
  return `${first.day}${separator}${last.day} ${last.month} ${last.year}`
}

/** First grapheme of a name, upper-cased only when that preserves its length. */
const firstGrapheme = (value: unknown) => {
  const match = String(value ?? '').trim().match(/^\P{M}\p{M}*/u)?.[0] ?? ''
  const upper = match.toUpperCase()
  return upper.length === match.length ? upper : match
}

export const initials = (data: PearlFields): [string, string] => [
  firstGrapheme(data.monogram_bride) || firstGrapheme(data.bride_name),
  firstGrapheme(data.monogram_groom) || firstGrapheme(data.groom_name),
]

export const httpsOnly = (value: unknown) => (typeof value === 'string' && /^https:\/\//i.test(value) ? value : undefined)

/** Map a saved order onto Pearl's field set. The three ceremonies read from
 * `events[0..2]`; the reception falls back to the order's own venue/date so a
 * single-event order still renders a complete invitation. */
export function toPearlFields(details: InvitationData): PearlFields {
  // An order with no celebrations still shows one, built from its main details.
  // Otherwise the slots follow the form exactly: 1 event -> 1 card.
  const eventCount = Math.max(1, Math.min(PEARL_EVENTS.length, details.events.length))
  const [mehndi = details.events.length ? undefined : {
    title: PEARL_DEFAULTS.nikah_title, date: details.date, time: details.time,
    venue: details.venue, address: details.address, map: details.map,
  }, nikah, reception] = details.events
  const brideFirst = details.brideFirst !== false
  const first = brideFirst ? details.bride : details.groom
  const second = brideFirst ? details.groom : details.bride
  const firstFamily = brideFirst ? details.brideFamily : details.groomFamily
  const secondFamily = brideFirst ? details.groomFamily : details.brideFamily
  const link = (event: typeof mehndi, fallback = '') =>
    event ? mapURL(event.venue, event.address, event.map) : fallback

  return {
    ...PEARL_DEFAULTS,
    offset: details.offset || PEARL_DEFAULTS.offset,
    event_count: eventCount,
    bride_name: first,
    groom_name: second,
    bride_full_name: first,
    groom_full_name: second,
    monogram_bride: '',
    monogram_groom: '',
    // Sits under the first name now, so no generic fallback line.
    bride_parents: firstFamily,
    groom_parents: secondFamily,
    // The wording frame grows with its text, so the order's welcome message fits.
    intro_line: details.message || PEARL_DEFAULTS.intro_line,

    mehndi_title: mehndi?.title || PEARL_DEFAULTS.mehndi_title,
    mehndi_date: mehndi?.date || PEARL_DEFAULTS.mehndi_date,
    mehndi_time: mehndi?.time || '',
    mehndi_venue: mehndi?.venue || '',
    mehndi_address: mehndi?.address || '',
    mehndi_maps_url: link(mehndi),
    mehndi_dress_code: details.dressCode,
    mehndi_notes: '',

    nikah_title: nikah?.title || PEARL_DEFAULTS.nikah_title,
    nikah_date: nikah?.date || details.date,
    nikah_time: nikah?.time || details.time,
    nikah_venue: nikah?.venue || details.venue,
    nikah_address: nikah?.address || details.address,
    nikah_maps_url: link(nikah, mapURL(details.venue, details.address, details.map)),
    nikah_dress_code: details.dressCode,
    nikah_notes: '',

    reception_title: reception?.title || PEARL_DEFAULTS.reception_title,
    wedding_date: reception?.date || details.date,
    reception_time: reception?.time || details.time,
    reception_venue: reception?.venue || details.venue,
    reception_address: reception?.address || details.address,
    reception_maps_url: link(reception, mapURL(details.venue, details.address, details.map)),
    reception_dress_code: details.dressCode,
    reception_notes: '',

    gifts: details.giftNote || PEARL_DEFAULTS.gifts,
  }
}

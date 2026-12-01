/* Maps a catalogue order onto the wedding object golden templates already render.
   Design copy that has no order field (verses, place names, parent honorifics) stays
   in the template. Family text is two lines when the order has a line break:
   first line, then the rest. One line stays a single parent row. */

import type { Celebration, InvitationData } from './model'
import { formatTime } from './model'
import type { RsvpTarget } from './rsvp'
import { saveOrderRsvp } from './rsvp'

export interface GoldenCouple {
  groomName: string
  brideName: string
  groomFullName: string
  brideFullName: string
  groomFather: string
  groomMother: string
  brideFather: string
  brideMother: string
  groomParentLabel?: string
  brideParentLabel?: string
}

export interface GoldenCelebration {
  id: string
  title: string
  date: string
  time: string
  venue: string
  address: string
  mapUrl?: string
  description?: string
}

export interface GoldenNote {
  id: string
  label: string
  text: string
}

export interface GoldenWedding {
  couple: GoldenCouple
  weddingDate: string
  celebrations: GoldenCelebration[]
  heading?: string
  blessing?: string
  personalNote?: string
  brideFirst?: boolean
  notes?: GoldenNote[]
}

export interface GoldenOrderCopy {
  heading: string
  blessing: string
  groomParentLabel?: string
  brideParentLabel?: string
}

export interface GoldenRsvpForm {
  name: string
  guestCount: number
  dietary: string
  attending: boolean | null
}

function familyLines(family: string): { father: string; mother: string } {
  const lines = family.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  return { father: lines[0] ?? '', mother: lines.slice(1).join(', ') }
}

function eventId(event: Celebration, index: number): string {
  if (event.id && /^[a-zA-Z0-9_-]{1,80}$/.test(event.id)) return event.id
  const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)
  return slug || `event-${index + 1}`
}

function scheduleNote(event: Celebration): string | undefined {
  if (!event.schedule?.length) return undefined
  const lines = event.schedule.flatMap(moment => {
    const when = moment.time ? formatTime(moment.time) : ''
    const line = [when, moment.title].filter(Boolean).join(' ')
    return line ? [line] : []
  })
  return lines.length ? lines.join(' · ') : undefined
}

function toCelebration(event: Celebration, index: number): GoldenCelebration {
  const description = scheduleNote(event)
  return {
    id: eventId(event, index),
    title: event.title,
    date: event.date,
    time: event.time ? formatTime(event.time) : '',
    venue: event.venue,
    address: event.address,
    ...(event.map ? { mapUrl: event.map } : {}),
    ...(description ? { description } : {}),
  }
}

export function goldenWeddingFromOrder(details: InvitationData, copy: GoldenOrderCopy): GoldenWedding {
  const groomFamily = familyLines(details.groomFamily)
  const brideFamily = familyLines(details.brideFamily)
  const celebrations = details.events.length
    ? details.events.map(toCelebration)
    : [toCelebration({
      id: 'wedding',
      title: 'The Wedding Ceremony',
      date: details.date,
      time: details.time,
      venue: details.venue,
      address: details.address,
      map: details.map,
    }, 0)]
  const notes: GoldenNote[] = [
    details.dressCode ? { id: 'dress', label: 'Dress code', text: details.dressCode } : undefined,
    details.giftNote ? { id: 'gift', label: 'Gift note', text: details.giftNote } : undefined,
  ].filter((note): note is GoldenNote => Boolean(note))

  return {
    couple: {
      groomName: details.groom,
      brideName: details.bride,
      groomFullName: details.groom,
      brideFullName: details.bride,
      groomFather: groomFamily.father,
      groomMother: groomFamily.mother,
      brideFather: brideFamily.father,
      brideMother: brideFamily.mother,
      groomParentLabel: copy.groomParentLabel,
      brideParentLabel: copy.brideParentLabel,
    },
    weddingDate: `${details.date}T${details.time || '00:00'}:00`,
    celebrations,
    heading: copy.heading,
    blessing: details.message.trim() || copy.blessing,
    ...(details.brideFirst ? { brideFirst: true } : {}),
    ...(notes.length ? { notes } : {}),
  }
}

export function goldenMusicFromOrder(details: InvitationData): { src: string; startAt?: number; volume: number } | undefined {
  if (!details.music) return undefined
  return {
    src: details.music,
    ...(details.musicStart !== undefined ? { startAt: details.musicStart } : {}),
    volume: 0.35,
  }
}

/* Dietary text is stored on the reply message. The golden form has no separate guest-name fields. */
export function submitGoldenRsvp(target: RsvpTarget | undefined) {
  return async (form: GoldenRsvpForm) => {
    if (!target) throw new Error('Please open the published invitation to send your RSVP.')
    if (form.attending === null) throw new Error('Please say whether you will attend.')
    await saveOrderRsvp(target, {
      name: form.name.trim(),
      attendance: form.attending ? 'yes' : 'no',
      count: form.attending ? form.guestCount : 0,
      guests: [],
      message: form.dietary.trim(),
    })
  }
}

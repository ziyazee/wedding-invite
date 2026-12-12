import type { Celebration, InvitationData } from '../../invitations/model'

export const WISTERIA_GARDEN_ID = 31

export const WISTERIA_GARDEN_SAMPLE: InvitationData = {
  template: WISTERIA_GARDEN_ID,
  groom: 'Aarav',
  bride: 'Meera',
  date: '2027-02-14',
  time: '16:30',
  timeText: '4:30 PM onwards',
  offset: '+05:30',
  venue: 'The Wisteria Conservatory',
  address: 'Taj Aravali Resort & Spa, Udaipur, Rajasthan',
  map: 'https://maps.google.com/?q=Taj+Aravali+Resort+Udaipur',
  message:
    'Together with our families, we joyfully invite you to celebrate the beginning of our forever beneath the blooming wisteria.',
  groomFamily: 'Son of Mr. Rajeshwar & Mrs. Nandini Kapoor\nNew Delhi',
  brideFamily: 'Daughter of Mr. Vikram & Mrs. Ananya Deshmukh\nMumbai',
  dressCode:
    'Garden Festive & Pastel Formals — soft lilac, sage green, ivory, or warm champagne. Comfortable footwear is encouraged for the lawn.',
  giftNote:
    'Your presence and warm blessings are the most cherished gift we could ask for as we begin this new chapter together.',
  music: '',
  gallery: '',
  events: [
    {
      id: 'mehndi',
      title: 'Mehndi & High Tea',
      date: '2027-02-13',
      time: '13:00',
      timeText: '1:00 PM – 4:30 PM',
      note: 'Sunlit courtyard, folk music & artisanal botanical refreshments',
      venue: 'The Jasmine Lawn',
      address: 'Taj Aravali Resort, Udaipur',
      map: 'https://maps.google.com/?q=Taj+Aravali+Resort+Udaipur',
    },
    {
      id: 'sangeet',
      title: 'Sangeet Under the Vines',
      date: '2027-02-13',
      time: '19:30',
      timeText: '7:30 PM onwards',
      note: 'An evening of music, dance & twilight dinner',
      venue: 'The Pergola Terrace',
      address: 'Taj Aravali Resort, Udaipur',
      map: 'https://maps.google.com/?q=Taj+Aravali+Resort+Udaipur',
    },
    {
      id: 'wedding',
      title: 'The Wedding Ceremony',
      date: '2027-02-14',
      time: '16:30',
      timeText: '4:30 PM onwards',
      note: 'Baraat welcomes at 4:00 PM followed by the Varmala & Pheras',
      venue: 'The Wisteria Conservatory',
      address: 'Taj Aravali Resort & Spa, Udaipur',
      map: 'https://maps.google.com/?q=Taj+Aravali+Resort+Udaipur',
    },
    {
      id: 'reception',
      title: 'Grand Garden Reception',
      date: '2027-02-14',
      time: '20:00',
      timeText: '8:00 PM onwards',
      note: 'Evening garden banquet & celebratory toasts',
      venue: 'The Grand Courtyard',
      address: 'Taj Aravali Resort & Spa, Udaipur',
      map: 'https://maps.google.com/?q=Taj+Aravali+Resort+Udaipur',
    },
  ],
}

export interface WgEvent extends Celebration {
  key: string
}

export function wgEvents(data: InvitationData): WgEvent[] {
  const list = data.events?.length
    ? data.events
    : [
        {
          id: 'wedding',
          title: 'The Wedding Ceremony',
          date: data.date,
          time: data.time,
          timeText: data.timeText,
          note: data.weddingNote,
          venue: data.venue,
          address: data.address,
          map: data.map,
        },
      ]
  return list.map((ev, index) => ({
    ...ev,
    key: ev.id?.trim() || `event-${index + 1}`,
  }))
}

export function wgTargetEpoch(data: InvitationData): number {
  const events = wgEvents(data)
  const epochs = events
    .map(ev => Date.parse(`${ev.date}T${ev.time || '00:00'}:00${data.offset || '+05:30'}`))
    .filter(Number.isFinite)
  if (epochs.length) return Math.min(...epochs)
  const fallback = Date.parse(`${data.date}T${data.time || '00:00'}:00${data.offset || '+05:30'}`)
  return Number.isFinite(fallback) ? fallback : Date.now()
}

export function wgDotDate(date: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  return m ? `${m[3]} · ${m[2]} · ${m[1]}` : date
}

export function wgLongDate(date: string): string {
  const parsed = new Date(`${date}T12:00:00Z`)
  if (!Number.isFinite(parsed.getTime())) return date
  return parsed.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function wgDayMonthYear(date: string): { weekday: string; day: string; monthYear: string } {
  const parsed = new Date(`${date}T12:00:00Z`)
  if (!Number.isFinite(parsed.getTime())) {
    return { weekday: '', day: date, monthYear: '' }
  }
  return {
    weekday: parsed.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }),
    day: parsed.toLocaleDateString('en-GB', { day: 'numeric', timeZone: 'UTC' }),
    monthYear: parsed.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' }),
  }
}

const WG_ICON_RULES: Array<[RegExp, string]> = [
  [/mehndi|mehendi|henna/i, 'mehndi'],
  [/haldi|pithi|\btel\b|ubtan|manjha/i, 'haldi'],
  [/sangeet|music|dance|cocktail|garba|dandiya/i, 'sangeet'],
  [/varmala|jaimala|baraat|engagement|sagai|roka|\bring\b/i, 'varmala'],
  [/wedding|shaadi|vivah|phera|mandap|ceremony|muhurat/i, 'mandap'],
  [/reception|dinner|banquet|party|brunch|lunch/i, 'reception'],
]
const WG_ICON_CYCLE = ['mehndi', 'sangeet', 'mandap', 'reception', 'haldi', 'varmala']

export function wgIconFor(ev: Celebration, index: number): string {
  const hit = WG_ICON_RULES.find(([re]) => re.test(ev.title || ''))
  return `/templates/wisteria-garden/ev-${hit ? hit[1] : WG_ICON_CYCLE[index % WG_ICON_CYCLE.length]}.webp`
}

export function wgInitials(first: string, second: string): string {
  const a = first.trim().charAt(0).toUpperCase() || 'A'
  const b = second.trim().charAt(0).toUpperCase() || 'M'
  return `${a} & ${b}`
}

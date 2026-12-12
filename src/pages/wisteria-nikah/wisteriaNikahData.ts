import type { Celebration, InvitationData } from '../../invitations/model'

export const WISTERIA_NIKAH_ID = 32

export const WN_BISMILLAH = 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'
export const WN_SURAH_AR =
  'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً'
export const WN_SURAH_EN =
  'And among His signs is that He created for you mates from among yourselves, that you may find tranquillity in them; and He placed between you affection and mercy.'
export const WN_SURAH_REF = 'Surah Ar-Rum · 30:21'
export const WN_DUA_AR = 'بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ'
export const WN_DUA_EN =
  'May Allah bless you both, shower His blessings upon you, and unite you in goodness.'

export const WISTERIA_NIKAH_SAMPLE: InvitationData = {
  template: WISTERIA_NIKAH_ID,
  groom: 'Zayn',
  bride: 'Aliyah',
  date: '2027-03-06',
  time: '19:00',
  timeText: '7:00 PM onwards',
  offset: '+05:30',
  venue: 'The Moonlit Courtyard',
  address: 'Falaknuma Palace Gardens, Hyderabad',
  map: 'https://maps.google.com/?q=Taj+Falaknuma+Palace+Hyderabad',
  message:
    'In the name of Allah, the Most Gracious, the Most Merciful — we warmly invite you to grace the Nikah & celebrations of our union with your prayers and presence.',
  groomFamily: 'Son of Mr. Tariq & Mrs. Farah Siddiqui\nHyderabad',
  brideFamily: 'Daughter of Dr. Imran & Mrs. Nadia Qureshi\nBengaluru',
  dressCode:
    'Traditional Festive Elegance — twilight plum, silver lilac, ivory, sage, or antique gold.',
  giftNote:
    'Your heartfelt duas and presence with us on this blessed evening are the greatest gift we could ever receive.',
  music: '',
  gallery: '',
  events: [
    {
      id: 'mehndi',
      title: 'Mehndi & Qawwali Evening',
      date: '2027-03-05',
      time: '18:30',
      timeText: '6:30 PM onwards',
      note: 'Twilight garden, henna artistry & Sufi melodies',
      venue: 'The Wisteria Verandah',
      address: 'Falaknuma Palace Gardens, Hyderabad',
      map: 'https://maps.google.com/?q=Taj+Falaknuma+Palace+Hyderabad',
    },
    {
      id: 'nikah',
      title: 'The Nikah Ceremony',
      date: '2027-03-06',
      time: '19:00',
      timeText: '7:00 PM · Dinner follows',
      note: 'Nikah Khwani at 7:30 PM followed by a royal courtyard banquet',
      venue: 'The Moonlit Courtyard',
      address: 'Falaknuma Palace Gardens, Hyderabad',
      map: 'https://maps.google.com/?q=Taj+Falaknuma+Palace+Hyderabad',
    },
    {
      id: 'walima',
      title: 'The Grand Walima',
      date: '2027-03-07',
      time: '19:30',
      timeText: '7:30 PM onwards',
      note: 'An evening of gratitude, blessings & warm hospitality',
      venue: 'The Nizam Durbar Lawn',
      address: 'Falaknuma Palace Gardens, Hyderabad',
      map: 'https://maps.google.com/?q=Taj+Falaknuma+Palace+Hyderabad',
    },
  ],
}

export interface WnEvent extends Celebration {
  key: string
}

export function wnEvents(data: InvitationData): WnEvent[] {
  const list = data.events?.length
    ? data.events
    : [
        {
          id: 'nikah',
          title: 'The Nikah Ceremony',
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

export function wnTargetEpoch(data: InvitationData): number {
  const events = wnEvents(data)
  const epochs = events
    .map(ev => Date.parse(`${ev.date}T${ev.time || '00:00'}:00${data.offset || '+05:30'}`))
    .filter(Number.isFinite)
  if (epochs.length) return Math.min(...epochs)
  const fallback = Date.parse(`${data.date}T${data.time || '00:00'}:00${data.offset || '+05:30'}`)
  return Number.isFinite(fallback) ? fallback : Date.now()
}

export function wnDotDate(date: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date)
  return m ? `${m[3]} · ${m[2]} · ${m[1]}` : date
}

export function wnLongDate(date: string): string {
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

const WN_ICON_RULES: Array<[RegExp, string]> = [
  [/mehndi|mehendi|henna/i, 'mehndi'],
  [/haldi|manjha|maiyun|ubtan/i, 'haldi'],
  [/nikah|nikkah|aqd|wedding|ceremony|shaadi/i, 'nikah'],
  [/walima|valima|dawat|dinner|banquet|reception/i, 'walima'],
  [/qawwali|sangeet|mehfil|music|dholki/i, 'henna'],
]
const WN_ICON_CYCLE = ['mehndi', 'nikah', 'walima', 'dessert', 'haldi', 'henna']

export function wnIconFor(ev: Celebration, index: number): string {
  const hit = WN_ICON_RULES.find(([re]) => re.test(ev.title || ''))
  return `/templates/wisteria-nikah/ev-${hit ? hit[1] : WN_ICON_CYCLE[index % WN_ICON_CYCLE.length]}.webp`
}

export function wnInitials(first: string, second: string): [string, string] {
  return [first.trim().charAt(0).toUpperCase() || 'Z', second.trim().charAt(0).toUpperCase() || 'A']
}

export function wnDateParts(date: string): { weekday: string; day: string; monthYear: string } {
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

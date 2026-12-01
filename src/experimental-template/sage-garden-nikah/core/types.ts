/* Golden — shared data types. Every section reads from WeddingData. */

export interface CoupleInfo {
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

export interface CelebrationEvent {
  id: string
  title: string
  /** YYYY-MM-DD */
  date: string
  /** Free text, e.g. "4:00 PM onwards" */
  time: string
  venue: string
  address: string
  /** Optional exact local start/end (YYYY-MM-DDTHH:mm). Falls back to parsing date + time. */
  startsAt?: string
  endsAt?: string
  /** Optional explicit map link. Falls back to a search on venue + address. */
  mapUrl?: string
  description?: string
}

/** A sacred line: Arabic shown once, whole, RTL; never split or used as ornament. */
export interface SacredText {
  arabic: string
  translation: string
  citation?: string
}

export interface ProgrammeItem {
  time: string
  title: string
  note?: string
  /** Icon key: 'arrival' | 'entrance' | 'nikkah' | 'dinner' | 'dua'. Unknown keys get a rosette. */
  icon?: string
}

export interface GuestNote {
  title: string
  text: string
}

export interface DressSwatch {
  name: string
  hex: string
}

export interface VenueInfo {
  name: string
  address: string
  note?: string
  mapUrl?: string
}

export interface WeddingData {
  couple: CoupleInfo
  /** ISO local datetime of the main ceremony. Drives the countdown. */
  weddingDate: string
  celebrations: CelebrationEvent[]
  heading?: string
  blessing?: string
  personalNote?: string
  /** Opening epigraph, e.g. Surah An-Naba 78:8. */
  openingVerse?: SacredText
  /** Shown top-centre of the couple section. */
  bismillah?: SacredText
  /** Dedicated verse section, e.g. Surah Ar-Rum 30:21. */
  verse?: SacredText
  /** Closing dua. */
  dua?: SacredText
  venue?: VenueInfo
  programme?: ProgrammeItem[]
  guestNotes?: GuestNote[]
  dressCode?: { note: string; swatches: DressSwatch[] }
  /** YYYY-MM-DD */
  rsvpBy?: string
  /** Sign-off line under the closing names. */
  signOff?: string
}

export interface RSVPFormData {
  name: string
  guestCount: number
  dietary: string
  attending: boolean | null
}

/** Media accepted by any slot: an image or a video. */
export interface MediaSpec {
  type: 'image' | 'video'
  src: string
  /** Video poster, also the reduced-motion still. */
  poster?: string
  alt?: string
  /** CSS object-position, e.g. "50% 30%". */
  position?: string
  /**
   * 'background' fills behind the section content (default).
   * 'banner' renders as a framed strip above the section content.
   */
  slot?: 'background' | 'banner'
  /** Scrim strength over the media. Default 'soft'. */
  overlay?: 'none' | 'soft' | 'strong'
  /** Gentle scroll parallax (background and banner only). */
  parallax?: boolean
  /** CSS aspect-ratio for banners, e.g. "16 / 9". */
  aspect?: string
}

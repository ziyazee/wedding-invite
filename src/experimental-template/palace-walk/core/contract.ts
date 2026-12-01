/* Palace Walk — the small set of shared interfaces. Rooms receive WeddingData plus a RoomCtx. */

import type { RSVPFormData } from './types'

export interface ScrollApi {
  stop: () => void
  start: () => void
  scrollTo: (target: number | string | HTMLElement) => void
}

export interface MusicApi {
  available: boolean
  playing: boolean
  start: () => void
  toggle: () => void
}

export interface MusicConfig {
  src: string
  volume?: number
  startAt?: number
}

export interface RoomCtx {
  reducedMotion: boolean
  scroll: ScrollApi
  music: MusicApi
  onRsvp?: (response: RSVPFormData) => void | Promise<void>
}

/* Palace Walk — the rooms, in walking order. Door boxes come from tools/door_key.py
   (fractions of the 9:16 plate). */

import gateMid from '../assets/generated/gate-mid.webp'
import gateFore from '../assets/generated/gate-fore.webp'
import hallMid from '../assets/generated/hall-mid.webp'
import hallFore from '../assets/generated/hall-fore.webp'
import courtMid from '../assets/generated/court-mid.webp'
import galleryMid from '../assets/generated/gallery-mid.webp'
import durbarMid from '../assets/generated/durbar-mid.webp'
import balconyScene from '../assets/generated/balcony-scene.webp'
import type { RoomDef } from '../core/Walk'
import type { RSVPFormData, WeddingData } from '../core/types'
import Gate, { GateCurtain } from '../rooms/Gate'
import type { DoorBox } from '../rooms/Gate'
import Hall from '../rooms/Hall'
import Court from '../rooms/Court'
import CourtWater from '../rooms/CourtWater'
import Gallery from '../rooms/Gallery'
import Durbar from '../rooms/Durbar'
import Balcony from '../rooms/Balcony'

const DOORS = {
  gate: { x0: 0.2681, y0: 0.2656, x1: 0.7306, y1: 0.8336 },
  hall: { x0: 0.3417, y0: 0.2305, x1: 0.6556, y1: 0.807 },
  court: { x0: 0.4083, y0: 0.3156, x1: 0.5903, y1: 0.5992 },
  gallery: { x0: 0.4264, y0: 0.3438, x1: 0.5667, y1: 0.6281 },
  durbar: { x0: 0.3611, y0: 0.2758, x1: 0.6347, y1: 0.7531 },
} satisfies Record<string, DoorBox>

const doorOf = (b: DoorBox) => ({ cy: (b.y0 + b.y1) / 2, w: b.x1 - b.x0, h: b.y1 - b.y0 })

interface RoomOpts {
  data: WeddingData
  reducedMotion: boolean
  opened: boolean
  onOpen: () => void
  onRestart: () => void
  onRsvp?: (response: RSVPFormData) => void | Promise<void>
}

export function buildRooms({ data, reducedMotion, opened, onOpen, onRestart, onRsvp }: RoomOpts): RoomDef[] {
  return [
    {
      id: 'gate',
      label: 'The Gate',
      mid: gateMid,
      fore: gateFore,
      door: doorOf(DOORS.gate),
      behind: <GateCurtain box={DOORS.gate} />,
      overlay: <Gate data={data} box={DOORS.gate} opened={opened} onOpen={onOpen} />,
      restClass: 'pw-rest--gate',
    },
    {
      id: 'hall',
      label: 'Entrance Hall',
      mid: hallMid,
      fore: hallFore,
      door: doorOf(DOORS.hall),
      content: <Hall data={data} reducedMotion={reducedMotion} />,
    },
    {
      id: 'court',
      label: 'The Courtyard',
      mid: courtMid,
      dress: <CourtWater src={courtMid} still={reducedMotion} />,
      door: doorOf(DOORS.court),
      content: <Court data={data} reducedMotion={reducedMotion} />,
    },
    {
      id: 'gallery',
      label: 'The Gallery',
      mid: galleryMid,
      door: doorOf(DOORS.gallery),
      content: <Gallery data={data} reducedMotion={reducedMotion} />,
    },
    {
      id: 'durbar',
      label: 'Durbar Hall',
      mid: durbarMid,
      door: doorOf(DOORS.durbar),
      content: <Durbar data={data} reducedMotion={reducedMotion} onRsvp={onRsvp} />,
    },
    {
      id: 'balcony',
      label: 'The Balcony',
      mid: balconyScene,
      overlay: <Balcony data={data} onRestart={onRestart} />,
      restClass: 'pw-rest--last',
    },
  ]
}

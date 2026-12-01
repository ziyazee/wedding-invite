/* Palace Walk — Room I, the gate at dusk. Bismillah in the sky, an ivory silk curtain hung in the
   doorway with the couple's seal; tapping the seal parts the curtain, starts the music and unlocks
   the walk. Names and date are carved into the steps. */

import type { WeddingData } from '../core/types'

const BISMILLAH = 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'

const formatLongDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export interface DoorBox {
  x0: number
  y0: number
  x1: number
  y1: number
}

const boxStyle = (b: DoorBox, bleed = 0) => ({
  left: `${b.x0 * 100 - bleed}%`,
  top: `${b.y0 * 100 - bleed}%`,
  width: `${(b.x1 - b.x0) * 100 + bleed * 2}%`,
  height: `${(b.y1 - b.y0) * 100 + bleed * 2}%`,
})

/** Plate-space doorway box from tools/door_key.py, so the curtain sits exactly in the opening. */
export function GateCurtain({ box }: { box: DoorBox }) {
  return (
    <div className="pw-curtain" style={boxStyle(box, 1)}>
      <i className="pw-curtain__half pw-curtain__half--left" />
      <i className="pw-curtain__half pw-curtain__half--right" />
    </div>
  )
}

function Seal({ a, b }: { a: string; b: string }) {
  return (
    <svg className="pw-seal__mark" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="57" />
      <circle cx="60" cy="60" r="50" className="pw-seal__inner" />
      <text x="44" y="70" textAnchor="middle">
        {a}
      </text>
      <text x="60" y="66" textAnchor="middle" className="pw-seal__amp">
        &amp;
      </text>
      <text x="77" y="70" textAnchor="middle">
        {b}
      </text>
    </svg>
  )
}

interface GateProps {
  data: WeddingData
  /** the doorway, so the seal sits on the curtain */
  box: DoorBox
  opened: boolean
  onOpen: () => void
}

/** Painted onto the gate plate (plate coordinates), so it zooms with the gate as you walk in. */
export default function Gate({ data, box, opened, onOpen }: GateProps) {
  const { brideName, groomName } = data.couple
  return (
    <div className={`pw-gate${opened ? ' is-open' : ''}`}>
      <p className="pw-gate__bismillah" lang="ar" dir="rtl">
        {BISMILLAH}
      </p>

      <div className="pw-gate__door" style={boxStyle(box)}>
        <button type="button" className="pw-seal" onClick={onOpen} disabled={opened} aria-hidden={opened}>
          <span className="pw-seal__eyebrow">The Nikah of</span>
          <Seal a={brideName[0]} b={groomName[0]} />
          <span className="pw-seal__cta">Tap the seal</span>
        </button>
        <p className="pw-gate__hint" aria-hidden={!opened}>
          Scroll to walk in
        </p>
      </div>

      <div className="pw-gate__names">
        <h1>
          {brideName} <span>&amp;</span> {groomName}
        </h1>
        <p>{formatLongDate(data.weddingDate)}</p>
      </div>
    </div>
  )
}

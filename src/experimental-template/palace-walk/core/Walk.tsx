/* Palace Walk — the walk engine.

   A sticky, phone-shaped stage holds every room's plates (wall with its doorway keyed out, plus an
   optional foreground frame). Beneath it the page scrolls a normal-flow track: one rest block per
   room (its content) followed by a travel block. Scroll position maps to a walk position g
   (room index + travel progress) and the camera maths places the plates. Forms stay in normal flow,
   so the mobile keyboard behaves.

   Under reduced motion the walk position snaps to the room in view; nothing zooms. */

import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { gsap } from './gsap'
import { afar, compose, geo, IDENTITY, smoothstep, toTransform, travel } from './camera'
import type { Door, Geo, Placement } from './camera'
import type { ScrollApi } from './contract'
import RoomIndicator from './RoomIndicator'

export interface RoomDef {
  id: string
  label: string
  /** wall plate, 9:16, doorway keyed transparent */
  mid: string
  /** foreground frame, 9:16, centre keyed transparent */
  fore?: string
  /** doorway measured by tools/door_key.py; omitted on the last room */
  door?: Door
  /** drawn inside the plate beneath the wall (fills or dresses the doorway) */
  behind?: ReactNode
  /** drawn inside the plate above the wall: living details (water, light) that zoom with the room */
  dress?: ReactNode
  /** rest-block content, scrolls over the still room */
  content?: ReactNode
  /** content painted onto the room in plate coordinates: it zooms with the room and fades as you leave */
  overlay?: ReactNode
  /** extra class on the rest block (sets its length) */
  restClass?: string
}

interface WalkProps {
  rooms: RoomDef[]
  reducedMotion: boolean
  scroll: ScrollApi
  /** class toggles on the stage, e.g. curtain state */
  stageClass?: string
  /** hide the room indicator (e.g. before the gate is opened) */
  showIndicator?: boolean
}

/** Travel starts when its block's top is this far (fraction of viewport) below the viewport top. */
const TRAVEL_LEAD = 0.5

export default function Walk({ rooms, reducedMotion, scroll, stageClass = '', showIndicator = true }: WalkProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const plateRefs = useRef<(HTMLDivElement | null)[]>([])
  const foreRefs = useRef<(HTMLImageElement | null)[]>([])
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([])
  const restRefs = useRef<(HTMLElement | null)[]>([])
  const travelRefs = useRef<(HTMLDivElement | null)[]>([])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const last = rooms.length - 1
    let g0: Geo = geo(stage.clientWidth, stage.clientHeight)
    let spans: { start: number; len: number }[] = []
    let rests: number[] = []
    let lastG = -1
    let lastRoom = -1

    const measure = () => {
      g0 = geo(stage.clientWidth, stage.clientHeight)
      const vh = window.innerHeight
      const y = window.scrollY
      spans = travelRefs.current.slice(0, last).map((el) => {
        const r = el?.getBoundingClientRect()
        return { start: (r?.top ?? 0) + y - vh * TRAVEL_LEAD, len: Math.max(r?.height ?? 1, 1) }
      })
      rests = restRefs.current.map((el) => (el?.getBoundingClientRect().top ?? 0) + y)
      lastG = -1
    }

    const walkPosition = (y: number) => {
      if (reducedMotion) {
        const mid = y + window.innerHeight * 0.5
        let room = 0
        rests.forEach((top, i) => {
          if (mid >= top) room = i
        })
        return room
      }
      let g = 0
      spans.forEach((s, i) => {
        if (y >= s.start) g = i + Math.min((y - s.start) / s.len, 1)
      })
      return g
    }

    const place = (g: number) => {
      const i = Math.min(Math.floor(g), last)
      const p = i === last ? 0 : g - i
      const e = smoothstep(0, 1, p)
      const placements: (Placement | null)[] = rooms.map(() => null)
      const door = rooms[i].door
      if (door) {
        const { here, next } = travel(g0, door, e)
        placements[i] = here
        placements[i + 1] = next
      } else placements[i] = IDENTITY
      // every room further along sits inside the previous one's doorway, so no opening is ever empty
      for (let j = i + 2; j <= last; j++) {
        const prev = placements[j - 1]
        const prevDoor = rooms[j - 1].door
        if (!prev || !prevDoor) break
        placements[j] = compose(prev, afar(g0, prevDoor))
      }

      rooms.forEach((_, j) => {
        const plate = plateRefs.current[j]
        const fore = foreRefs.current[j]
        const overlay = overlayRefs.current[j]
        const pl = placements[j]
        if (overlay) {
          const o = !pl ? 0 : j === i ? 1 - smoothstep(0.06, 0.4, p) : j === i + 1 ? smoothstep(0.88, 1, p) : 0
          overlay.style.visibility = o > 0.001 ? 'visible' : 'hidden'
          overlay.style.opacity = String(o)
          if (pl) overlay.style.transform = toTransform(pl)
        }
        if (plate) {
          plate.style.visibility = pl ? 'visible' : 'hidden'
          if (pl) {
            plate.style.transform = toTransform(pl)
            plate.style.opacity = j === i ? String(1 - smoothstep(0.8, 1, p)) : '1'
          }
        }
        if (fore) {
          let o = 0
          let s = 1
          if (j === i) {
            o = 1 - smoothstep(0.15, 0.6, p)
            s = 1 + 1.4 * Math.pow(e, 1.6)
          } else if (j === i + 1) {
            o = smoothstep(0.62, 1, p)
            s = 1.45 - 0.45 * e
          }
          fore.style.visibility = o > 0.001 ? 'visible' : 'hidden'
          fore.style.opacity = String(o)
          fore.style.transform = `scale(${s.toFixed(4)})`
        }
      })

      const room = Math.min(Math.round(g), last)
      if (room !== lastRoom) {
        lastRoom = room
        setCurrent(room)
      }
    }

    const tick = () => {
      const g = walkPosition(window.scrollY)
      if (Math.abs(g - lastG) < 1e-4) return
      lastG = g
      place(g)
    }

    measure()
    tick()
    const ro = new ResizeObserver(() => {
      measure()
      tick()
    })
    ro.observe(stage)
    ro.observe(document.body)
    gsap.ticker.add(tick)
    return () => {
      ro.disconnect()
      gsap.ticker.remove(tick)
    }
  }, [rooms, reducedMotion])

  const goTo = useCallback(
    (index: number) => {
      const el = restRefs.current[index]
      if (el) scroll.scrollTo(el)
    },
    [scroll],
  )

  return (
    <div className={`pw-walk${reducedMotion ? ' is-still' : ''}`}>
      <div className={`pw-stage ${stageClass}`} ref={stageRef} aria-hidden="true">
        {rooms.map((room, i) => (
          <Fragment key={room.id}>
            <div
              className="pw-plate"
              style={{ zIndex: (rooms.length - i) * 2 }}
              ref={(el) => {
                plateRefs.current[i] = el
              }}
            >
              {room.behind}
              <img className="pw-plate__img" src={room.mid} alt="" decoding="async" />
              {room.dress}
            </div>
            {room.fore && (
              <img
                className="pw-plate pw-plate__img pw-fore"
                src={room.fore}
                alt=""
                decoding="async"
                style={{ zIndex: 100 + rooms.length - i }}
                ref={(el) => {
                  foreRefs.current[i] = el
                }}
              />
            )}
          </Fragment>
        ))}
      </div>

      <div className="pw-overlays">
        {rooms.map((room, i) =>
          room.overlay ? (
            <div
              key={room.id}
              className="pw-plate pw-overlay"
              ref={(el) => {
                overlayRefs.current[i] = el
              }}
            >
              {room.overlay}
            </div>
          ) : null,
        )}
      </div>

      <div className="pw-track">
        {rooms.map((room, i) => (
          <Fragment key={room.id}>
            <section
              className={`pw-rest ${room.restClass ?? ''}`}
              id={`pw-room-${room.id}`}
              aria-label={room.label}
              ref={(el) => {
                restRefs.current[i] = el
              }}
            >
              {room.content}
            </section>
            {i < rooms.length - 1 && (
              <div
                className="pw-travel"
                aria-hidden="true"
                ref={(el) => {
                  travelRefs.current[i] = el
                }}
              />
            )}
          </Fragment>
        ))}
      </div>

      {showIndicator && current > 0 && <RoomIndicator labels={rooms.map((r) => r.label)} current={current} onSelect={goTo} />}
    </div>
  )
}

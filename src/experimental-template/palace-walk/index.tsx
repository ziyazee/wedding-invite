/* Palace Walk — a modern-royal Nikah invitation you walk through: each doorway opens onto the next
   room. Route: /experimental/palace-walk */

import { useCallback, useEffect, useMemo, useState } from 'react'
import ThemeRoot from './core/ThemeRoot'
import MusicButton from './core/MusicButton'
import Walk from './core/Walk'
import { theme } from './core/theme'
import { useMusic } from './core/useMusic'
import { useReducedMotion } from './core/useReducedMotion'
import { useScroll } from './core/useScroll'
import { buildRooms } from './config/rooms'
import { sampleWedding } from './config/sample'
import type { WeddingData } from './core/types'
import musicSrc from './assets/music.mp3'
import './styles/palace.css'

const MUSIC = { src: musicSrc, volume: 0.35 }

/** ?events=N previews the gallery with N celebrations (sample events repeated). */
function previewData(): WeddingData {
  const n = Number(new URLSearchParams(window.location.search).get('events'))
  if (!n || n < 1) return sampleWedding
  const base = sampleWedding.celebrations
  const celebrations = Array.from({ length: Math.min(n, 8) }, (_, i) => ({ ...base[i % base.length], id: `${base[i % base.length].id}-${i}` }))
  return { ...sampleWedding, celebrations }
}

export default function PalaceWalk() {
  const reducedMotion = useReducedMotion()
  const scroll = useScroll(reducedMotion)
  const { api: music, audioProps } = useMusic(MUSIC)
  const [opened, setOpened] = useState(false)
  const [data] = useState(previewData)

  useEffect(() => {
    window.scrollTo(0, 0)
    scroll.stop()
    return () => scroll.start()
  }, [scroll])

  const open = useCallback(() => {
    setOpened(true)
    scroll.start()
    music.start()
  }, [scroll, music])

  const restart = useCallback(() => scroll.scrollTo(0), [scroll])

  const rooms = useMemo(
    () =>
      buildRooms({
        data,
        reducedMotion,
        opened,
        onOpen: open,
        onRestart: restart,
        onRsvp: (response) => {
          console.info('[palace-walk] RSVP', response)
        },
      }),
    [data, reducedMotion, opened, open, restart],
  )

  return (
    <ThemeRoot theme={theme}>
      <audio {...audioProps} />
      <Walk
        rooms={rooms}
        reducedMotion={reducedMotion}
        scroll={scroll}
        stageClass={opened ? 'is-open' : ''}
        showIndicator={opened}
      />
      {opened && <MusicButton music={music} />}
    </ThemeRoot>
  )
}

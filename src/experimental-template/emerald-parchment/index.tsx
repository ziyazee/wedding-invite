/* Emerald Parchment (experimental redesign) — "Malabar Lantern Night".
   Route: /experimental/emerald-parchment. ?opening=image opens on the still of the unrolled sheet. */

import { useMemo } from 'react'
import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { goldenConfig, openingImage, openingVideo } from './config/layout'
import './styles/golden.css' // core first, so section css can override it
import './sections'

export default function EmeraldParchmentNikah() {
  const config = useMemo(() => {
    const mode = new URLSearchParams(window.location.search).get('opening')
    return { ...goldenConfig, opening: { ...goldenConfig.opening, media: mode === 'image' ? openingImage : openingVideo } }
  }, [])

  return (
    <GoldenRenderer
      config={config}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[emerald-parchment] RSVP', response)
      }}
    />
  )
}

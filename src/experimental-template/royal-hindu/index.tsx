/* Royal Hindu (Shubh Vivah) — experimental template. Route: /experimental/royal-hindu
   A pan-Indian royal Hindu wedding: a sandstone torana over a lotus sarovar at godhuli, painted in
   layered planes that separate in depth as you scroll. Sacred text appears once, at the apex
   (see planning/cultural-direction.md). */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { goldenConfig } from './config/layout'
import './styles/golden.css' // core first, so section css can override it
import './sections'

export default function RoyalHindu() {
  return (
    <GoldenRenderer
      config={goldenConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[royal-hindu] RSVP', response)
      }}
    />
  )
}

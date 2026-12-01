/* Sage Garden Nikah — experimental template. Route: /experimental/sage-garden-nikah
   A British South Asian Nikkah in a sunlit sage-and-ivory garden sanctuary. */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { sgnConfig } from './config/layout'
import './styles/golden.css' // core first, so section css can override it
import './sections'

export default function SageGardenNikah() {
  return (
    <GoldenRenderer
      config={sgnConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[sage-garden-nikah] RSVP', response)
      }}
    />
  )
}

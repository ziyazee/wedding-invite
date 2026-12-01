/* Botanical — an English-conservatory Nikah suite in cotton-rag stationery.
   Route: /experimental/botanical */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { goldenConfig } from './config/layout'
import './styles/golden.css' // core first, so section css can override it
import './sections'

export default function Botanical() {
  return (
    <GoldenRenderer
      config={goldenConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[botanical] RSVP', response)
      }}
    />
  )
}

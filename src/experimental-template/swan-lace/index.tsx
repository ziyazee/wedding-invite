/* Swan Lace — powder-blue quilted silk, lace, pearls and swans. Generic (not religion-based).
   Route: /experimental/swan-lace */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { swanLaceConfig } from './config/layout'
import './styles/golden.css' // core first, so section css can override it
import './sections'

export default function SwanLace() {
  return (
    <GoldenRenderer
      config={swanLaceConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[swan-lace] RSVP', response)
      }}
    />
  )
}

/* Santorini Blue — experimental template. Route: /experimental/santorini-blue */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { santoriniConfig } from './config/layout'
import './styles/golden.css' // core first, so section css can override it
import './sections'

export default function SantoriniBlue() {
  return (
    <GoldenRenderer
      config={santoriniConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[santorini-blue] RSVP', response)
      }}
    />
  )
}

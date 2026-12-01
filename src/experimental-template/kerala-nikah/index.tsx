/* Kerala Nikah (Mappila) — experimental template. Route: /experimental/kerala-nikah
   A Malabar Muslim nikah: a teak jharokha over the backwater, kasavu zari, khatam lattice and lantern light.
   No people, animals or birds by design; Arabic is live text (see planning/cultural-direction.md). */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { goldenConfig } from './config/layout'
import './styles/golden.css' // core first, so section css can override it
import './sections'

export default function KeralaNikah() {
  return (
    <GoldenRenderer
      config={goldenConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[kerala-nikah] RSVP', response)
      }}
    />
  )
}

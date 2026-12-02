/* Punjabi Heritage (Viah) — experimental template. Route: /experimental/punjabi-heritage
   A culture-led Punjabi wedding: a brick deorhi at winter dusk, phulkari, sarhon and brass lamplight.
   No religious symbols by design (see planning/cultural-direction.md). */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { goldenConfig } from './config/layout'
import { CatalogTextProvider } from '../../invitations/catalogText'
import { goldenMusicFromOrder, goldenWeddingFromOrder, submitGoldenRsvp } from '../../invitations/goldenOrder'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import './styles/golden.css' // core first, so section css can override it
import './sections'

const orderCopy = {
  heading: 'With the blessings of our elders, we invite you to the wedding of our beloved',
  blessing: 'Jug jug jeeo. May your home always be full, your fields always golden, and your hearts always together.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

export function PunjabiHeritageOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
  const music = goldenMusicFromOrder(details)
  return (
    <CatalogTextProvider templateId={details.template} layout={details.textOverrides}>
      <GoldenRenderer
        config={music ? { ...goldenConfig, music } : goldenConfig}
        data={goldenWeddingFromOrder(details, orderCopy)}
        onRsvp={submitGoldenRsvp(rsvpTarget)}
      />
    </CatalogTextProvider>
  )
}

export default function PunjabiHeritage() {
  return (
    <GoldenRenderer
      config={goldenConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[punjabi-heritage] RSVP', response)
      }}
    />
  )
}

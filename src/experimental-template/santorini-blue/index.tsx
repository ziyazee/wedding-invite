/* Santorini Blue — experimental template. Route: /experimental/santorini-blue */

import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { santoriniConfig } from './config/layout'
import { CatalogTextProvider } from '../../invitations/catalogText'
import { goldenMusicFromOrder, goldenWeddingFromOrder, submitGoldenRsvp } from '../../invitations/goldenOrder'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import './styles/golden.css' // core first, so section css can override it
import './sections'

const orderCopy = {
  heading: 'We joyfully announce the wedding of our children',
  blessing: 'May your days be as bright as island sunlight, and your love as deep as the Aegean.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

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

export function SantoriniBlueOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
  const music = goldenMusicFromOrder(details)
  return (
    <CatalogTextProvider templateId={details.template} layout={details.textOverrides}>
      <GoldenRenderer
        config={music ? { ...santoriniConfig, music } : santoriniConfig}
        data={goldenWeddingFromOrder(details, orderCopy)}
        onRsvp={submitGoldenRsvp(rsvpTarget)}
      />
    </CatalogTextProvider>
  )
}

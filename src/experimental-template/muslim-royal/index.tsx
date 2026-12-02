/* Muslim Royal — experimental template. Route: /experimental/muslim-royal
   A Muslim royal wedding: a marble iwan at dusk, emerald and zardozi, mogra, roses and Arabic calligraphy.
   Aniconic by design: no people or animals (see planning/cultural-direction.md). */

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
  heading: 'With the blessings of Allah, and the love of our families, we invite you to the wedding of our beloved',
  blessing: 'May Allah bless you both, shower His blessings upon you, and unite you in goodness.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

export default function MuslimRoyal() {
  return (
    <GoldenRenderer
      config={goldenConfig}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[muslim-royal] RSVP', response)
      }}
    />
  )
}

export function MuslimRoyalOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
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

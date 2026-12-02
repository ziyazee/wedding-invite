/* Botanical — an English-conservatory Nikah suite in cotton-rag stationery.
   Route: /experimental/botanical */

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
  heading: 'With the blessings of Allah and our families, we request the pleasure of your company at the Nikah of',
  blessing: 'May Allah bless you both, shower His blessings upon you both, and unite you both in goodness.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

/* Verses and the Bismillah line are design copy; hosts, reply-by date and dress palette have no order field. */
const designCopy = {
  bismillahEnglish: sampleWedding.bismillahEnglish,
  coverVerse: sampleWedding.coverVerse,
  verse: sampleWedding.verse,
  closingLine: sampleWedding.closingLine,
}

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

export function BotanicalOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
  const music = goldenMusicFromOrder(details)
  return (
    <CatalogTextProvider templateId={details.template} layout={details.textOverrides}>
      <GoldenRenderer
        config={music ? { ...goldenConfig, music } : goldenConfig}
        data={{ ...goldenWeddingFromOrder(details, orderCopy), ...designCopy }}
        onRsvp={submitGoldenRsvp(rsvpTarget)}
      />
    </CatalogTextProvider>
  )
}

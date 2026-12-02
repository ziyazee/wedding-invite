/* Royal Hindu (Shubh Vivah) — experimental template. Route: /experimental/royal-hindu
   A pan-Indian royal Hindu wedding: a sandstone torana over a lotus sarovar at godhuli, painted in
   layered planes that separate in depth as you scroll. Sacred text appears once, at the apex
   (see planning/cultural-direction.md). */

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
  heading: 'With the divine grace of Shri Ganesha and the blessings of our elders, we joyfully invite you to the wedding of',
  blessing: 'May this union be blessed with love, dharma and togetherness.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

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

export function RoyalHinduOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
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

/* Tamil Wedding (Thirumanam) — Route: /experimental/tamil-wedding
   ?opening=image switches the Opening to image mode.
   Catalogue orders render TamilWeddingOrder. */

import { useMemo } from 'react'
import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { goldenConfig, openingImage, openingVideo } from './config/layout'
import { CatalogTextProvider } from '../../invitations/catalogText'
import { goldenMusicFromOrder, goldenWeddingFromOrder, submitGoldenRsvp } from '../../invitations/goldenOrder'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import './styles/tamil.css' // core first, so section css can override it
import './sections'

const orderCopy = {
  heading: 'With the grace of God and the blessings of our elders, we invite you to the wedding of',
  blessing: 'May this union be blessed with love, joy and togetherness.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

export function TamilWeddingOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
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

export default function TamilWedding() {
  const config = useMemo(() => {
    const mode = new URLSearchParams(window.location.search).get('opening')
    return { ...goldenConfig, opening: { ...goldenConfig.opening, media: mode === 'image' ? openingImage : openingVideo } }
  }, [])

  return (
    <GoldenRenderer
      config={config}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[tamil-wedding] RSVP', response)
      }}
    />
  )
}

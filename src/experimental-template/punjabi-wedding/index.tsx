/* Punjabi Wedding — Route: /experimental/punjabi-wedding
   ?opening=image switches the Opening to image mode. */

import { useMemo } from 'react'
import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { goldenConfig, openingImage, openingVideo } from './config/layout'
import { CatalogTextProvider } from '../../invitations/catalogText'
import { goldenMusicFromOrder, goldenWeddingFromOrder, submitGoldenRsvp } from '../../invitations/goldenOrder'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import './styles/punjabi.css' // core first, so section css can override it
import './sections'

const orderCopy = {
  heading: 'With the blessings of Waheguru, together with their families, invite you to the Anand Karaj of',
  blessing: 'May Waheguru bless this union with love, humility and a lifetime of togetherness. Chardi Kala.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

export default function PunjabiWedding() {
  const config = useMemo(() => {
    const mode = new URLSearchParams(window.location.search).get('opening')
    return { ...goldenConfig, opening: { ...goldenConfig.opening, media: mode === 'image' ? openingImage : openingVideo } }
  }, [])

  return (
    <GoldenRenderer
      config={config}
      data={sampleWedding}
      onRsvp={(response) => {
        console.info('[punjabi-wedding] RSVP', response)
      }}
    />
  )
}

export function PunjabiWeddingOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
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

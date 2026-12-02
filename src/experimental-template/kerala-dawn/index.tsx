/* Kerala Dawn — experimental wedding invitation template (Malayali Vivaham).
   Route: /experimental/kerala-dawn  (?opening=image switches to the lamp-lit still opening).
   Catalogue template 20 renders KeralaDawnOrder at /kerala-dawn and on published invitations. */

import './styles/golden.css'
import './sections'

import { GoldenRenderer } from './core'
import type { GoldenConfig, RSVPFormData, WeddingData } from './core'
import { goldenConfig, openingImage } from './config/layout'
import { sampleWedding } from './config/sample'
import { CatalogTextProvider } from '../../invitations/catalogText'
import { goldenMusicFromOrder, goldenWeddingFromOrder, submitGoldenRsvp } from '../../invitations/goldenOrder'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'

const orderCopy = {
  heading:
    'Before the sacred flame of the Nilavilakku and with the blessings of our elders, we invite you to celebrate the auspicious Vivaham of',
  blessing: 'May the light of the Nilavilakku guide your new home, and every dawn find you together.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

export function KeralaDawnOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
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

export interface KeralaDawnProps {
  data?: WeddingData
  config?: GoldenConfig
  onRsvp?: (response: RSVPFormData) => void | Promise<void>
}

export default function KeralaDawn({
  data = sampleWedding,
  config = goldenConfig,
  onRsvp,
}: KeralaDawnProps) {
  const mode =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('opening') : null
  const resolved =
    mode === 'image'
      ? { ...config, opening: { ...config.opening, media: openingImage } }
      : config

  return <GoldenRenderer config={resolved} data={data} onRsvp={onRsvp} />
}

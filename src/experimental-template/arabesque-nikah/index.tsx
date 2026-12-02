import { GoldenRenderer } from './core'
import { sampleWedding } from './config/sample'
import { layout } from './config/layout'
import { CatalogTextProvider } from '../../invitations/catalogText'
import { goldenMusicFromOrder, goldenWeddingFromOrder, submitGoldenRsvp } from '../../invitations/goldenOrder'
import type { InvitationData } from '../../invitations/model'
import type { RsvpTarget } from '../../invitations/rsvp'
import './styles/golden.css'
import './sections'

const orderCopy = {
  heading: 'With the blessings of Allah and our families, we invite you to our Nikah.',
  blessing: 'May Allah fill our home with kindness and our years together with love.',
  groomParentLabel: 'Son of',
  brideParentLabel: 'Daughter of',
}

export function ArabesqueNikahOrder({ details, rsvpTarget }: { details: InvitationData; rsvpTarget?: RsvpTarget }) {
  const music = goldenMusicFromOrder(details)
  return (
    <CatalogTextProvider templateId={details.template} layout={details.textOverrides}>
      <GoldenRenderer
        config={music ? { ...layout, music } : layout}
        data={goldenWeddingFromOrder(details, orderCopy)}
        onRsvp={submitGoldenRsvp(rsvpTarget)}
      />
    </CatalogTextProvider>
  )
}

export default function ArabesqueNikah() {
  return <GoldenRenderer config={layout} data={sampleWedding} />
}

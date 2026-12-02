import InvitationRenderer from '../invitations/InvitationRenderer'
import { invitationExample } from '../invitations/templateData'

const example = invitationExample(27)
const details = example ? {
  ...example,
  companyName: 'Shaadi Invites',
  companyLogo: '/logo.png',
} : undefined

export default function RoyalHinduPreview() {
  if (!details) return null
  return <InvitationRenderer details={details} />
}

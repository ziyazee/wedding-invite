import InvitationRenderer from '../invitations/InvitationRenderer'
import { invitationExample } from '../invitations/templateData'

const example = invitationExample(28)
const details = example ? {
  ...example,
  companyName: 'Shaadi Invites',
  companyLogo: '/logo.png',
} : undefined

export default function SantoriniBluePreview() {
  if (!details) return null
  return <InvitationRenderer details={details} />
}

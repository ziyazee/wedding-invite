import { Suspense, lazy } from 'react'
import { InvitationContext } from '../invitations/context'
import { invitationExample } from '../invitations/templateData'

const TimelessUnion = lazy(() => import('./TimelessUnion'))
const example = invitationExample(3)
// The demo omits the optional dress code and gift note sections.
const details = example && { ...example, dressCode: '', giftNote: '' }

export default function TimelessUnionPreview() {
  if (!details) return null
  return <InvitationContext.Provider value={details}><Suspense fallback={null}><TimelessUnion /></Suspense></InvitationContext.Provider>
}

/* Side-effect module: registers every built-in Kerala Dawn section once. */

import { registerSections } from '../core'
import opening from './opening'
import couple from './couple'
import countdown from './countdown'
import celebrations from './celebrations'
import rsvp from './rsvp'
import closing from './closing'

registerSections([opening, couple, countdown, celebrations, rsvp, closing])

export { opening, couple, countdown, celebrations, rsvp, closing }

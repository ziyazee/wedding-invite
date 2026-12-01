/* Sage Garden Nikah — sections. Adding a section = create its folder, add one line here,
   then add one line to config/layout.ts. */

import { registerSections } from '../core'
import opening from './opening'
import countdown from './countdown'
import couple from './couple'
import verse from './verse'
import celebrations from './celebrations'
import venue from './venue'
import programme from './programme'
import rsvp from './rsvp'
import closing from './closing'

registerSections([opening, countdown, couple, verse, celebrations, venue, programme, rsvp, closing])

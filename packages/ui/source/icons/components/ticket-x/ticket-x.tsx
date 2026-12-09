import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ticket-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z' }],
  ['path', { d: 'M9.5 9.5l5.0 5.0' }],
  ['path', { d: 'M14.5 9.5l-5.0 5.0' }],
]

/**
 * An invalid ticket.
 */
export const TicketX = createAnimatedIcon({ name: 'TicketX', iconNode, ...ownMotion })

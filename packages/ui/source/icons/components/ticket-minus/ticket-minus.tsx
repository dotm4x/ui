import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ticket-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z' }],
  ['path', { d: 'M9.5 12h5.0' }],
]

/**
 * Removes a ticket.
 */
export const TicketMinus = createAnimatedIcon({ name: 'TicketMinus', iconNode, ...ownMotion })

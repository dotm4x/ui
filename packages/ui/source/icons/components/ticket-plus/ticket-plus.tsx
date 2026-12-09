import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ticket-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z' }],
  ['path', { d: 'M12 9.5v5.0' }],
  ['path', { d: 'M9.5 12h5.0' }],
]

/**
 * Adds a ticket.
 */
export const TicketPlus = createAnimatedIcon({ name: 'TicketPlus', iconNode, ...ownMotion })

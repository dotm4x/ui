import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ticket-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z' }],
  ['path', { d: 'M8.8 12l2.0 2.0 4.0 -4.0' }],
]

/**
 * A valid ticket.
 */
export const TicketCheck = createAnimatedIcon({ name: 'TicketCheck', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ticket/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z' }],
  ['path', { d: 'M15 8v1M15 11.5v1M15 15v1' }],
]

/**
 * A ticket.
 */
export const Ticket = createAnimatedIcon({ name: 'Ticket', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/messages-square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 4h11v9H7l-4 3z' }],
  ['path', { d: 'M17 9h4v11l-4-3h-7v-1' }],
]

/**
 * A conversation.
 */
export const MessagesSquare = createAnimatedIcon({ name: 'MessagesSquare', iconNode, ...ownMotion })

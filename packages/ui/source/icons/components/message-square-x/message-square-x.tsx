import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M10.0 8.0l5.0 5.0' }],
  ['path', { d: 'M15.0 8.0l-5.0 5.0' }],
]

/**
 * Deletes a message.
 */
export const MessageSquareX = createAnimatedIcon({ name: 'MessageSquareX', iconNode, ...ownMotion })

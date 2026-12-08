import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M8 9h9' }],
  ['path', { d: 'M8 12.5h6' }],
]

/**
 * A message.
 */
export const MessageSquare = createAnimatedIcon({ name: 'MessageSquare', iconNode, ...ownMotion })

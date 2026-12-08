import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  ['path', { d: 'M9.5 10.0l5.0 5.0' }],
  ['path', { d: 'M14.5 10.0l-5.0 5.0' }],
]

/**
 * Closes a chat.
 */
export const MessageCircleX = createAnimatedIcon({ name: 'MessageCircleX', iconNode, ...ownMotion })

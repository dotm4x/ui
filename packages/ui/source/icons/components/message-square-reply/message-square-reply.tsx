import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-reply/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M11 8l-3 2.5 3 2.5' }],
  ['path', { d: 'M8 10.5h4a2.5 2.5 0 0 1 2.5 2.5' }],
]

/**
 * A reply.
 */
export const MessageSquareReply = createAnimatedIcon({
  name: 'MessageSquareReply',
  iconNode,
  ...ownMotion,
})

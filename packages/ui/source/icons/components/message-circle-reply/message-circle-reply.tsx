import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-reply/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  ['path', { d: 'M11 9l-3 3 3 3' }],
  ['path', { d: 'M8 12h5a3 3 0 0 1 3 3' }],
]

/**
 * Replies in a chat.
 */
export const MessageCircleReply = createAnimatedIcon({
  name: 'MessageCircleReply',
  iconNode,
  ...ownMotion,
})

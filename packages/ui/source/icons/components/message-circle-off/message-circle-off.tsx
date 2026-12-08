import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Chat off.
 */
export const MessageCircleOff = createAnimatedIcon({
  name: 'MessageCircleOff',
  iconNode,
  ...ownMotion,
})

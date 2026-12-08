import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  ['path', { d: 'M8.4 12.5l2.25 2.25 4.5 -4.5' }],
]

/**
 * A chat that was read.
 */
export const MessageCircleCheck = createAnimatedIcon({
  name: 'MessageCircleCheck',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Messages off.
 */
export const MessageSquareOff = createAnimatedIcon({
  name: 'MessageSquareOff',
  iconNode,
  ...ownMotion,
})

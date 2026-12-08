import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M12.5 7.5v6' }],
  ['path', { d: 'M9.5 10.5h6' }],
]

/**
 * Writes a new message.
 */
export const MessageSquarePlus = createAnimatedIcon({
  name: 'MessageSquarePlus',
  iconNode,
  ...ownMotion,
})

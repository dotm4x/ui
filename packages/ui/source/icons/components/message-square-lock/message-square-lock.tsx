import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  ['path', { d: 'M11 9.5V8.5a1.5 1.5 0 0 1 3 0v1' }],
  ['rect', { x: 10, y: 9.5, width: 5, height: 4, rx: 1 }],
]

/**
 * A private message.
 */
export const MessageSquareLock = createAnimatedIcon({
  name: 'MessageSquareLock',
  iconNode,
  ...ownMotion,
})

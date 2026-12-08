import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-question/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  ['path', { d: 'M10 10a2 2 0 1 1 2.8 1.8c-.5.2-.8.6-.8 1.2' }],
  ['path', { d: 'M12 15.5h.01' }],
]

/**
 * An unknown chat.
 */
export const MessageCircleQuestion = createAnimatedIcon({
  name: 'MessageCircleQuestion',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-circle-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4a8.5 8.5 0 1 1-4.5 15.7L3 21l1.5-4A8.5 8.5 0 0 1 12 4z' }],
  [
    'path',
    {
      d: 'M12 15c-2-1.4-3.4-2.6-3.4-4a1.7 1.7 0 0 1 3.4-.5 1.7 1.7 0 0 1 3.4.5c0 1.4-1.4 2.6-3.4 4z',
    },
  ],
]

/**
 * A loved chat.
 */
export const MessageCircleHeart = createAnimatedIcon({
  name: 'MessageCircleHeart',
  iconNode,
  ...ownMotion,
})

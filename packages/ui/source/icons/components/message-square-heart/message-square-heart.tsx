import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/message-square-heart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 0-1z' }],
  [
    'path',
    {
      d: 'M12.5 14c-1.5-1-2.5-2-2.5-3.2a1.2 1.2 0 0 1 2.5-.4 1.2 1.2 0 0 1 2.5.4c0 1.2-1 2.2-2.5 3.2z',
    },
  ],
]

/**
 * A loved message.
 */
export const MessageSquareHeart = createAnimatedIcon({
  name: 'MessageSquareHeart',
  iconNode,
  ...ownMotion,
})

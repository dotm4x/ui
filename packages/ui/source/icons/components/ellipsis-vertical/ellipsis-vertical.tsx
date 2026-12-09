import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ellipsis-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 5h.01' }],
  ['path', { d: 'M12 12h.01' }],
  ['path', { d: 'M12 19h.01' }],
]

/**
 * More options.
 */
export const EllipsisVertical = createAnimatedIcon({
  name: 'EllipsisVertical',
  iconNode,
  ...ownMotion,
})

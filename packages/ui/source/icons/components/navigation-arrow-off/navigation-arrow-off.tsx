import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/navigation-arrow-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l7 18-7-4-7 4z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Heading off.
 */
export const NavigationArrowOff = createAnimatedIcon({
  name: 'NavigationArrowOff',
  iconNode,
  ...ownMotion,
})

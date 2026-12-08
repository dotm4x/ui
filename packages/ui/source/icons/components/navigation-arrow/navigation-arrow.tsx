import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/navigation-arrow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M12 3l7 18-7-4-7 4z' }]]

/**
 * Heading.
 */
export const NavigationArrow = createAnimatedIcon({
  name: 'NavigationArrow',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rectangle-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['rect', { x: 6, y: 2, width: 12, height: 20, rx: 2 }]]

/**
 * A tall rectangle.
 */
export const RectangleVertical = createAnimatedIcon({
  name: 'RectangleVertical',
  iconNode,
  ...ownMotion,
})

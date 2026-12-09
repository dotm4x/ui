import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rectangle-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['rect', { x: 2, y: 6, width: 20, height: 12, rx: 2 }]]

/**
 * A wide rectangle.
 */
export const RectangleHorizontal = createAnimatedIcon({
  name: 'RectangleHorizontal',
  iconNode,
  ...ownMotion,
})

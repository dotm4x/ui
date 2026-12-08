import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rectangle-ellipsis/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 20, height: 12, rx: 2 }],
  ['path', { d: 'M8 12h.01M12 12h.01M16 12h.01' }],
]

/**
 * A field with dots.
 */
export const RectangleEllipsis = createAnimatedIcon({
  name: 'RectangleEllipsis',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-text-align-middle-center/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 10.5h6' }],
  ['path', { d: 'M10 13.5h4' }],
]

/**
 * Text aligned middle center.
 */
export const SquareTextAlignMiddleCenter = createAnimatedIcon({
  name: 'SquareTextAlignMiddleCenter',
  iconNode,
  ...ownMotion,
})

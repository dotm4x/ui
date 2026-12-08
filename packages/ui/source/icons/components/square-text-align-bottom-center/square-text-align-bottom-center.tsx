import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-text-align-bottom-center/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 14h6' }],
  ['path', { d: 'M10 17h4' }],
]

/**
 * Text aligned bottom center.
 */
export const SquareTextAlignBottomCenter = createAnimatedIcon({
  name: 'SquareTextAlignBottomCenter',
  iconNode,
  ...ownMotion,
})

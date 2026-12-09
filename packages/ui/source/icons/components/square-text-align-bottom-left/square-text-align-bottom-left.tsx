import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-text-align-bottom-left/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M7 14h6' }],
  ['path', { d: 'M7 17h4' }],
]

/**
 * Text aligned bottom left.
 */
export const SquareTextAlignBottomLeft = createAnimatedIcon({
  name: 'SquareTextAlignBottomLeft',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-text-align-middle-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M11 10.5h6' }],
  ['path', { d: 'M13 13.5h4' }],
]

/**
 * Text aligned middle right.
 */
export const SquareTextAlignMiddleRight = createAnimatedIcon({
  name: 'SquareTextAlignMiddleRight',
  iconNode,
  ...ownMotion,
})

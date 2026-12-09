import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-text-align-top-right/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M11 7h6' }],
  ['path', { d: 'M13 10h4' }],
]

/**
 * Text aligned top right.
 */
export const SquareTextAlignTopRight = createAnimatedIcon({
  name: 'SquareTextAlignTopRight',
  iconNode,
  ...ownMotion,
})

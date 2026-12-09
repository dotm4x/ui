import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-code/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M10 9l-3 3 3 3' }],
  ['path', { d: 'M14 9l3 3-3 3' }],
]

/**
 * A code box.
 */
export const SquareCode = createAnimatedIcon({ name: 'SquareCode', iconNode, ...ownMotion })

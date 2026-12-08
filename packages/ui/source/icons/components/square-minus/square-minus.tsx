import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 12h8' }],
]

/**
 * Takes from a box.
 */
export const SquareMinus = createAnimatedIcon({ name: 'SquareMinus', iconNode, ...ownMotion })

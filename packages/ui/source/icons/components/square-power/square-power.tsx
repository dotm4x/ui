import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-power/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 7v5' }],
  ['path', { d: 'M15.5 9a5 5 0 1 1-7 0' }],
]

/**
 * Power, in a square.
 */
export const SquarePower = createAnimatedIcon({ name: 'SquarePower', iconNode, ...ownMotion })

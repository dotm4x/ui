import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 8v8' }],
  ['path', { d: 'M8 12h8' }],
]

/**
 * Adds to a box.
 */
export const SquarePlus = createAnimatedIcon({ name: 'SquarePlus', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/square-padding/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M3 12h5' }],
  ['path', { d: 'M16 12h5' }],
  ['path', { d: 'M12 3v5' }],
  ['path', { d: 'M12 16v5' }],
]

/**
 * Inner space of a box.
 */
export const SquarePadding = createAnimatedIcon({ name: 'SquarePadding', iconNode, ...ownMotion })

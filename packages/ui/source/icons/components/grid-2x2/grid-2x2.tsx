import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-2x2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M3 12h18' }],
]

/**
 * A grid of four.
 */
export const Grid2x2 = createAnimatedIcon({ name: 'Grid2x2', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-3x3/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M9 3v18' }],
  ['path', { d: 'M15 3v18' }],
  ['path', { d: 'M3 9h18' }],
  ['path', { d: 'M3 15h18' }],
]

/**
 * A three by three grid.
 */
export const Grid3x3 = createAnimatedIcon({ name: 'Grid3x3', iconNode, ...ownMotion })

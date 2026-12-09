import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/columns-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 3v18' }],
]

/**
 * Two columns.
 */
export const Columns2 = createAnimatedIcon({ name: 'Columns2', iconNode, ...ownMotion })

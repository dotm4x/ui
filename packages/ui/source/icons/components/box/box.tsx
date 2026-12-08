import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/box/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3 4 7v10l8 4 8-4V7z' }],
  ['path', { d: 'm4 7 8 4 8-4' }],
  ['path', { d: 'M12 11v10' }],
]

/**
 * Represents a package or an object.
 */
export const Box = createAnimatedIcon({ name: 'Box', iconNode, ...ownMotion })

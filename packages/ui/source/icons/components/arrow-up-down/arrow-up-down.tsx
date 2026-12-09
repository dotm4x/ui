import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 20L8 4' }],
  ['path', { d: 'M4 8l4 -4 4 4' }],
  ['path', { d: 'M16 4L16 20' }],
  ['path', { d: 'M12 16l4 4 4 -4' }],
]

/**
 * Goes up and down.
 */
export const ArrowUpDown = createAnimatedIcon({ name: 'ArrowUpDown', iconNode, ...ownMotion })

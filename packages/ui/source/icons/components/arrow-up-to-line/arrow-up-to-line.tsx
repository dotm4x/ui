import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-up-to-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21L12 8' }],
  ['path', { d: 'M8 12l4 -4 4 4' }],
  ['path', { d: 'M4 3h16' }],
]

/**
 * Goes up to the end.
 */
export const ArrowUpToLine = createAnimatedIcon({ name: 'ArrowUpToLine', iconNode, ...ownMotion })

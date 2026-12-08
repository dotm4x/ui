import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/arrow-big-up-dash/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l7 8h-4v5H9v-5H5z' }],
  ['path', { d: 'M9 20h6' }],
]

/**
 * A big arrow going up, from a line.
 */
export const ArrowBigUpDash = createAnimatedIcon({ name: 'ArrowBigUpDash', iconNode, ...ownMotion })

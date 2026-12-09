import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/egg/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11z' }],
  ['path', { d: 'M9 14a3 3 0 0 0 3 3' }],
]

/**
 * An egg.
 */
export const Egg = createAnimatedIcon({ name: 'Egg', iconNode, ...ownMotion })

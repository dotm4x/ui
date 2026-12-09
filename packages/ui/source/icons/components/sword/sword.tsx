import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sword/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4l11 11' }],
  ['path', { d: 'M12 18l6-6' }],
  ['path', { d: 'M18 18l2.5 2.5' }],
]

/**
 * A sword.
 */
export const Sword = createAnimatedIcon({ name: 'Sword', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pyramid/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3L3 19l9 2 9-2z' }],
  ['path', { d: 'M12 3v18' }],
]

/**
 * A pyramid.
 */
export const Pyramid = createAnimatedIcon({ name: 'Pyramid', iconNode, ...ownMotion })

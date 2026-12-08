import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rainbow/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 18a9 9 0 0 1 18 0' }],
  ['path', { d: 'M6 18a6 6 0 0 1 12 0' }],
  ['path', { d: 'M9 18a3 3 0 0 1 6 0' }],
]

/**
 * A rainbow.
 */
export const Rainbow = createAnimatedIcon({ name: 'Rainbow', iconNode, ...ownMotion })

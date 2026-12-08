import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'm9 9 6 6' }],
  ['path', { d: 'm15 9-6 6' }],
]

/**
 * Marks a failure or an error.
 */
export const CircleX = createAnimatedIcon({ name: 'CircleX', iconNode, ...ownMotion })

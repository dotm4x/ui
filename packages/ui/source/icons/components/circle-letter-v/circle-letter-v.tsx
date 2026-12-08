import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-v/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.12 7.52L12 16.48L14.88 7.52' }],
]

/**
 * The letter V in a circle.
 */
export const CircleLetterV = createAnimatedIcon({ name: 'CircleLetterV', iconNode, ...ownMotion })

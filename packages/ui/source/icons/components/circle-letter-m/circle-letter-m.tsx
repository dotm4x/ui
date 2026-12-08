import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-m/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.44 16.48L9.44 7.52L12 12.64L14.56 7.52L14.56 16.48' }],
]

/**
 * The letter M in a circle.
 */
export const CircleLetterM = createAnimatedIcon({ name: 'CircleLetterM', iconNode, ...ownMotion })

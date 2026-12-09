import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-k/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.28 7.52L9.28 16.48M14.4 7.52L9.28 12.64M10.88 11.36L14.72 16.48' }],
]

/**
 * The letter K in a circle.
 */
export const CircleLetterK = createAnimatedIcon({ name: 'CircleLetterK', iconNode, ...ownMotion })

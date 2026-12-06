import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-k/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.44 7.52L9.44 16.48M14.56 7.52L9.44 12.64M11.04 11.36L14.88 16.48' }],
]

/**
 * The letter K in a circle.
 */
export const CircleLetterK = createAnimatedIcon({ name: 'CircleLetterK', iconNode, ...ownMotion })

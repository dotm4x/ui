import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-l/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.44 7.52L9.44 16.48L14.56 16.48' }],
]

/**
 * The letter L in a circle.
 */
export const CircleLetterL = createAnimatedIcon({ name: 'CircleLetterL', iconNode, ...ownMotion })

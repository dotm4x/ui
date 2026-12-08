import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.44 7.52L14.56 16.48M14.56 7.52L9.44 16.48' }],
]

/**
 * The letter X in a circle.
 */
export const CircleLetterX = createAnimatedIcon({ name: 'CircleLetterX', iconNode, ...ownMotion })

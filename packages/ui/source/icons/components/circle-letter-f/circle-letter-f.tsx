import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-f/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M14.56 7.52L9.44 7.52L9.44 16.48M9.44 12L13.28 12' }],
]

/**
 * The letter F in a circle.
 */
export const CircleLetterF = createAnimatedIcon({ name: 'CircleLetterF', iconNode, ...ownMotion })

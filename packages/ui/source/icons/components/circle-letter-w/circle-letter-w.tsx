import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-w/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8.8 7.52L10.4 16.48L12 10.72L13.6 16.48L15.2 7.52' }],
]

/**
 * The letter W in a circle.
 */
export const CircleLetterW = createAnimatedIcon({ name: 'CircleLetterW', iconNode, ...ownMotion })

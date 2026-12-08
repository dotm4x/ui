import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-i/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M10.08 7.52L13.92 7.52M12 7.52L12 16.48M10.08 16.48L13.92 16.48' }],
]

/**
 * The letter I in a circle.
 */
export const CircleLetterI = createAnimatedIcon({ name: 'CircleLetterI', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-a/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8.8 16.48L12 7.52L15.2 16.48M10.08 13.28L13.92 13.28' }],
]

/**
 * The letter A in a circle.
 */
export const CircleLetterA = createAnimatedIcon({ name: 'CircleLetterA', iconNode, ...ownMotion })

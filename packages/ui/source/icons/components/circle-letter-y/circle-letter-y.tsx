import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-y/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.12 7.52L12 12L14.88 7.52M12 12L12 16.48' }],
]

/**
 * The letter Y in a circle.
 */
export const CircleLetterY = createAnimatedIcon({ name: 'CircleLetterY', iconNode, ...ownMotion })

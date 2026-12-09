import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-u/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.44 7.56L9.44 13.32C9.44 17.48 14.56 17.48 14.56 13.32L14.56 7.56' }],
]

/**
 * The letter U in a circle.
 */
export const CircleLetterU = createAnimatedIcon({ name: 'CircleLetterU', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-u/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M9.44 7.52L9.44 13.28C9.44 17.44 14.56 17.44 14.56 13.28L14.56 7.52' }],
]

/**
 * The letter U in a circle.
 */
export const CircleLetterU = createAnimatedIcon({ name: 'CircleLetterU', iconNode, ...ownMotion })

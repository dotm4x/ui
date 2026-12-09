import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-o/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 7.52C16.16 7.52 16.16 16.48 12 16.48C7.84 16.48 7.84 7.52 12 7.52Z' }],
]

/**
 * The letter O in a circle.
 */
export const CircleLetterO = createAnimatedIcon({ name: 'CircleLetterO', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-c/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M14.88 9.44C13.6 7.2 9.12 7.2 9.12 12C9.12 16.8 13.6 16.8 14.88 14.56' }],
]

/**
 * The letter C in a circle.
 */
export const CircleLetterC = createAnimatedIcon({ name: 'CircleLetterC', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/circle-letter-c/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M15.2 9.44C13.92 7.2 9.44 7.2 9.44 12C9.44 16.8 13.92 16.8 15.2 14.56' }],
]

/**
 * The letter C in a circle.
 */
export const CircleLetterC = createAnimatedIcon({ name: 'CircleLetterC', iconNode, ...ownMotion })

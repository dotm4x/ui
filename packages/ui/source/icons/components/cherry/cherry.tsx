import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cherry/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 17, r: 3.5 }],
  ['circle', { cx: 17, cy: 16, r: 3.5 }],
  ['path', { d: 'M7 13.5C7 9 9.5 5.5 13 4' }],
  ['path', { d: 'M17 12.5C17 9 15.5 5.5 13 4' }],
  ['path', { d: 'M13 4c2-2 5-2 7-1-1 2.5-4 3.5-7 1z' }],
]

/**
 * Cherries.
 */
export const Cherry = createAnimatedIcon({ name: 'Cherry', iconNode, ...ownMotion })

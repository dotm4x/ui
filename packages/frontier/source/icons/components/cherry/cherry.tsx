import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/cherry/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 17, r: 3 }],
  ['circle', { cx: 17, cy: 17, r: 3 }],
  ['path', { d: 'M7 14C7 8 10 5 15 4' }],
  ['path', { d: 'M17 14c0-4-1-7-2-10' }],
  ['path', { d: 'M15 4c2 0 4 .5 5 2' }],
]

/**
 * Cherries.
 */
export const Cherry = createAnimatedIcon({ name: 'Cherry', iconNode, ...ownMotion })

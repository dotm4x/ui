import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-arrow-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 16L12 8' }],
  ['path', { d: 'M8.5 11.5l3.5 -3.5 3.5 3.5' }],
]

/**
 * Goes up.
 */
export const CircleArrowUp = createAnimatedIcon({ name: 'CircleArrowUp', iconNode, ...ownMotion })

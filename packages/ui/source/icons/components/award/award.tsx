import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/award/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 9, r: 6 }],
  ['path', { d: 'M8.5 14L7 21l5-3 5 3-1.5-7' }],
]

/**
 * An award.
 */
export const Award = createAnimatedIcon({ name: 'Award', iconNode, ...ownMotion })

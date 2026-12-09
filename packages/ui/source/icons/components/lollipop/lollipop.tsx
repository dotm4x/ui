import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lollipop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 10, cy: 9, r: 6 }],
  ['path', { d: 'M14.5 13.5L20 21' }],
  ['path', { d: 'M8 9a2 2 0 1 1 3 1.5' }],
]

/**
 * A lollipop.
 */
export const Lollipop = createAnimatedIcon({ name: 'Lollipop', iconNode, ...ownMotion })

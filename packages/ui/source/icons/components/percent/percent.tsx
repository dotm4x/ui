import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/percent/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 7, cy: 7, r: 2.5 }],
  ['circle', { cx: 17, cy: 17, r: 2.5 }],
  ['path', { d: 'M19 5L5 19' }],
]

/**
 * A percent sign.
 */
export const Percent = createAnimatedIcon({ name: 'Percent', iconNode, ...ownMotion })

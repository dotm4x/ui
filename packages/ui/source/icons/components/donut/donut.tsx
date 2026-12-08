import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/donut/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
  ['path', { d: 'M7 8h.01M16 7h.01M7.5 16h.01M16.5 15.5h.01' }],
]

/**
 * A donut.
 */
export const Donut = createAnimatedIcon({ name: 'Donut', iconNode, ...ownMotion })

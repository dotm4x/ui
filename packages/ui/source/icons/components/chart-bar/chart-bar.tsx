import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-bar/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M8 7h10' }],
  ['path', { d: 'M8 12h6' }],
  ['path', { d: 'M8 17h12' }],
]

/**
 * Horizontal bars.
 */
export const ChartBar = createAnimatedIcon({ name: 'ChartBar', iconNode, ...ownMotion })

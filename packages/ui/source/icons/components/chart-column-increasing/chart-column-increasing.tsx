import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-column-increasing/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M8 17v-3' }],
  ['path', { d: 'M13 17v-7' }],
  ['path', { d: 'M18 17V6' }],
]

/**
 * Growing columns.
 */
export const ChartColumnIncreasing = createAnimatedIcon({
  name: 'ChartColumnIncreasing',
  iconNode,
  ...ownMotion,
})

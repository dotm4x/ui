import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-no-axes-column/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 20v-6' }],
  ['path', { d: 'M12 20V6' }],
  ['path', { d: 'M18 20v-10' }],
]

/**
 * Columns.
 */
export const ChartNoAxesColumn = createAnimatedIcon({
  name: 'ChartNoAxesColumn',
  iconNode,
  ...ownMotion,
})

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-area/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M8 16v-5l4-3 3 3 4-5v10z' }],
]

/**
 * A filled trend.
 */
export const ChartArea = createAnimatedIcon({ name: 'ChartArea', iconNode, ...ownMotion })

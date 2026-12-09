import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-pie/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 4a8.5 8.5 0 1 0 9 9h-9z' }],
  ['path', { d: 'M15 3a7 7 0 0 1 6 6h-6z' }],
]

/**
 * A pie chart.
 */
export const ChartPie = createAnimatedIcon({ name: 'ChartPie', iconNode, ...ownMotion })

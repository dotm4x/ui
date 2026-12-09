import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-line/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 3v15a2 2 0 0 0 2 2h15' }],
  ['path', { d: 'M8 15l3.5-4 3 2.5L20 7' }],
]

/**
 * A line chart.
 */
export const ChartLine = createAnimatedIcon({ name: 'ChartLine', iconNode, ...ownMotion })

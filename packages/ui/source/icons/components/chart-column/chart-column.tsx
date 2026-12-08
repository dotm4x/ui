import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-column/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 3v15a2 2 0 0 0 2 2h15' }],
  ['path', { d: 'M9 16v-5' }],
  ['path', { d: 'M13 16V7' }],
  ['path', { d: 'M17 16v-3' }],
]

/**
 * A column chart.
 */
export const ChartColumn = createAnimatedIcon({ name: 'ChartColumn', iconNode, ...ownMotion })

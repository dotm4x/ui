import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-gantt/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M8 7h6' }],
  ['path', { d: 'M11 12h7' }],
  ['path', { d: 'M9 17h5' }],
]

/**
 * A plan in time.
 */
export const ChartGantt = createAnimatedIcon({ name: 'ChartGantt', iconNode, ...ownMotion })

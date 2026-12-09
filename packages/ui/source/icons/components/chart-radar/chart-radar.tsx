import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-radar/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l9 6.5-3.5 10.5h-11L3 9.5z' }],
  ['path', { d: 'M12 9l4 3-1.5 4.5h-5L8 12z' }],
]

/**
 * A radar chart.
 */
export const ChartRadar = createAnimatedIcon({ name: 'ChartRadar', iconNode, ...ownMotion })

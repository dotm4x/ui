import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-scatter/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M9 15h.01' }],
  ['path', { d: 'M12 10h.01' }],
  ['path', { d: 'M15 13h.01' }],
  ['path', { d: 'M18 7h.01' }],
]

/**
 * Scattered points.
 */
export const ChartScatter = createAnimatedIcon({ name: 'ChartScatter', iconNode, ...ownMotion })

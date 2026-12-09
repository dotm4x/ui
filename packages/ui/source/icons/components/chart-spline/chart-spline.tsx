import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chart-spline/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 4v16h16' }],
  ['path', { d: 'M7 16c3 0 3-8 6-8s3 4 7-2' }],
]

/**
 * A curve.
 */
export const ChartSpline = createAnimatedIcon({ name: 'ChartSpline', iconNode, ...ownMotion })

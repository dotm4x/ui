import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/car/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 16v-4l2.5-1.5L8 6h8l2.5 4.5L21 12v4' }],
  ['path', { d: 'M6.5 10.5h11' }],
  ['path', { d: 'M3 16h2.5M10.5 16h3M18.5 16H21' }],
  ['circle', { cx: 8, cy: 16.5, r: 2.5 }],
  ['circle', { cx: 16, cy: 16.5, r: 2.5 }],
]

/**
 * A car.
 */
export const Car = createAnimatedIcon({ name: 'Car', iconNode, ...ownMotion })

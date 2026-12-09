import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bike/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 16.5, r: 3.5 }],
  ['circle', { cx: 18, cy: 16.5, r: 3.5 }],
  ['path', { d: 'M6 16.5h5.5l4-8.5' }],
  ['path', { d: 'M6 16.5L9.5 8h6' }],
  ['path', { d: 'M15.5 8l2.5 8.5' }],
  ['path', { d: 'M9.5 8V6.5M8 6.5h3' }],
  ['path', { d: 'M15.5 8l-.5-3h2.5' }],
]

/**
 * A bicycle.
 */
export const Bike = createAnimatedIcon({ name: 'Bike', iconNode, ...ownMotion })

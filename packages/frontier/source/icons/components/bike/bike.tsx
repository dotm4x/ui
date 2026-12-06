import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/bike/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 4.5, cy: 17, r: 3.5 }],
  ['circle', { cx: 19.5, cy: 17, r: 3.5 }],
  ['path', { d: 'M4.5 17h7l5-9' }],
  ['path', { d: 'M4.5 17L8.5 8h8' }],
  ['path', { d: 'M16.5 8l3 9' }],
  ['path', { d: 'M8.5 8V6M6.5 6h4' }],
  ['path', { d: 'M16.5 8l-.5-3h3' }],
]

/**
 * A bicycle.
 */
export const Bike = createAnimatedIcon({ name: 'Bike', iconNode, ...ownMotion })

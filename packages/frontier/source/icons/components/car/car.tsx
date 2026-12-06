import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/car/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 17H3v-5l2-5h12l4 5v5h-2' }],
  ['path', { d: 'M9 17h6' }],
  ['path', { d: 'M3 12h18' }],
  ['circle', { cx: 7, cy: 17, r: 2 }],
  ['circle', { cx: 17, cy: 17, r: 2 }],
]

/**
 * A car.
 */
export const Car = createAnimatedIcon({ name: 'Car', iconNode, ...ownMotion })

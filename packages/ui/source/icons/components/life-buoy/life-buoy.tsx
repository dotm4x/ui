import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/life-buoy/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['circle', { cx: 12, cy: 12, r: 4 }],
  ['path', { d: 'M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5' }],
]

/**
 * A lifebuoy.
 */
export const LifeBuoy = createAnimatedIcon({ name: 'LifeBuoy', iconNode, ...ownMotion })

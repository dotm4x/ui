import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-moon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10-1A3.7 3.7 0 0 1 14.5 21z' }],
  ['path', { d: 'M20.72 8.53A3.43 3.43 0 1 1 16.5 4.3a2.82 2.82 0 0 0 4.22 4.23z' }],
]

/**
 * A cloudy night.
 */
export const CloudMoon = createAnimatedIcon({ name: 'CloudMoon', iconNode, ...ownMotion })

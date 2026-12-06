import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-moon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 21a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10 1.5A3.5 3.5 0 0 1 19 21z' }],
  ['path', { d: 'M12.5 9.5A5 5 0 1 1 8.5 3a4 4 0 0 0 4 6.5z' }],
]

/**
 * A cloudy night.
 */
export const CloudMoon = createAnimatedIcon({ name: 'CloudMoon', iconNode, ...ownMotion })

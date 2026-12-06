import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-sun/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 20a3.5 3.5 0 0 1 0-7 5 5 0 0 1 9.5 1 3 3 0 0 1-.5 6z' }],
  ['path', { d: 'M9 9.5a3.5 3.5 0 0 1 6-1.5' }],
  ['path', { d: 'M12 2v2M5 5l1.5 1.5M19 5l-1.5 1.5M20 11h2' }],
]

/**
 * Partly sunny.
 */
export const CloudSun = createAnimatedIcon({ name: 'CloudSun', iconNode, ...ownMotion })

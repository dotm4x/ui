import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sunrise/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 17a5 5 0 0 1 10 0' }],
  ['path', { d: 'M2 17h20' }],
  ['path', { d: 'M12 4v5M5 10l1.5 1.5M19 10l-1.5 1.5' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * Sunrise.
 */
export const Sunrise = createAnimatedIcon({ name: 'Sunrise', iconNode, ...ownMotion })

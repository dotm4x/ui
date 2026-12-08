import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/sunset/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 17a5 5 0 0 1 10 0' }],
  ['path', { d: 'M2 17h20' }],
  ['path', { d: 'M12 9V4' }],
  ['path', { d: 'M9.5 6.5L12 9l2.5-2.5' }],
  ['path', { d: 'M6 21h12' }],
]

/**
 * Sunset.
 */
export const Sunset = createAnimatedIcon({ name: 'Sunset', iconNode, ...ownMotion })

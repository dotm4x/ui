import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/umbrella/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12a9 9 0 0 1 18 0z' }],
  ['path', { d: 'M12 12v7a2 2 0 0 0 4 0' }],
]

/**
 * An umbrella.
 */
export const Umbrella = createAnimatedIcon({ name: 'Umbrella', iconNode, ...ownMotion })

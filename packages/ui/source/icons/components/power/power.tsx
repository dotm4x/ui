import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/power/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v9' }],
  ['path', { d: 'M7.5 6a8 8 0 1 0 9 0' }],
]

/**
 * Turns on or off.
 */
export const Power = createAnimatedIcon({ name: 'Power', iconNode, ...ownMotion })

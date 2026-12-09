import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flip-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 5L3 19h5z' }],
  ['path', { d: 'M16 5l5 14h-5z' }],
  ['path', { d: 'M12 3v2M12 8v2M12 14v2M12 19v2' }],
]

/**
 * Flips sideways.
 */
export const FlipHorizontal = createAnimatedIcon({ name: 'FlipHorizontal', iconNode, ...ownMotion })

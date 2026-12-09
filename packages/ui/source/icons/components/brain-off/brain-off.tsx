import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/brain-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 5a3 3 0 0 0-6 1 3.5 3.5 0 0 0-2 5.5A3.5 3.5 0 0 0 6 17a3 3 0 0 0 6 1z' }],
  ['path', { d: 'M12 5a3 3 0 0 1 6 1 3.5 3.5 0 0 1 2 5.5A3.5 3.5 0 0 1 18 17a3 3 0 0 1-6 1z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Brain is off.
 */
export const BrainOff = createAnimatedIcon({ name: 'BrainOff', iconNode, ...ownMotion })

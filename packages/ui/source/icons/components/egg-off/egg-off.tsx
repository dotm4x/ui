import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/egg-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11z' }],
  ['path', { d: 'M9 14a3 3 0 0 0 3 3' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Egg is off.
 */
export const EggOff = createAnimatedIcon({ name: 'EggOff', iconNode, ...ownMotion })

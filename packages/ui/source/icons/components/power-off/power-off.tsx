import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/power-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3v9' }],
  ['path', { d: 'M7.5 6a8 8 0 1 0 9 0' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Power is off.
 */
export const PowerOff = createAnimatedIcon({ name: 'PowerOff', iconNode, ...ownMotion })

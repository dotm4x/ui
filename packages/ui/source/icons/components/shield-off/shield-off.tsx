import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6z' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Protection turned off.
 */
export const ShieldOff = createAnimatedIcon({ name: 'ShieldOff', iconNode, ...ownMotion })

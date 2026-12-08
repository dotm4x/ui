import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z' }],
  ['path', { d: 'M12 8.5v6' }],
  ['path', { d: 'M9 11.5h6' }],
]

/**
 * Adds protection.
 */
export const ShieldPlus = createAnimatedIcon({ name: 'ShieldPlus', iconNode, ...ownMotion })

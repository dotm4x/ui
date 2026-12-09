import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-lock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z' }],
  ['path', { d: 'M10.5 11v-1a1.5 1.5 0 0 1 3 0v1' }],
  ['rect', { x: 9.5, y: 11, width: 5, height: 4, rx: 1 }],
]

/**
 * A locked shield.
 */
export const ShieldLock = createAnimatedIcon({ name: 'ShieldLock', iconNode, ...ownMotion })

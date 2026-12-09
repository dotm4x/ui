import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lamp-floor/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 3h6l2 8H7z' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M8 21h8' }],
]

/**
 * A floor lamp.
 */
export const LampFloor = createAnimatedIcon({ name: 'LampFloor', iconNode, ...ownMotion })

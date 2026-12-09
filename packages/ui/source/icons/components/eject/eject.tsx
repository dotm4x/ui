import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eject/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 5l7 9H5z' }],
  ['path', { d: 'M5 19h14' }],
]

/**
 * Ejects.
 */
export const Eject = createAnimatedIcon({ name: 'Eject', iconNode, ...ownMotion })

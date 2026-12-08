import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/lamp/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8l3 9H5z' }],
  ['path', { d: 'M12 12v9' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M16 12v3' }],
]

/**
 * A lamp.
 */
export const Lamp = createAnimatedIcon({ name: 'Lamp', iconNode, ...ownMotion })

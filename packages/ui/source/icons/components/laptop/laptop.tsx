import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/laptop/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 5, width: 14, height: 10, rx: 2 }],
  ['path', { d: 'M3 19h18' }],
]

/**
 * Represents a computer or the system theme.
 */
export const Laptop = createAnimatedIcon({ name: 'Laptop', iconNode, ...ownMotion })

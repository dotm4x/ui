import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/minimize-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M20 10h-6V4' }],
  ['path', { d: 'M4 14h6v6' }],
  ['path', { d: 'M14 10l7-7' }],
  ['path', { d: 'M3 21l7-7' }],
]

/**
 * Shrinks.
 */
export const Minimize2 = createAnimatedIcon({ name: 'Minimize2', iconNode, ...ownMotion })

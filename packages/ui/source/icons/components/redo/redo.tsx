import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/redo/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'm15 14 5-5-5-5' }],
  ['path', { d: 'M20 9H9.500a5.500 5.500 0 0 0 0 11H13' }],
]

/**
 * Does it again.
 */
export const Redo = createAnimatedIcon({ name: 'Redo', iconNode, ...ownMotion })

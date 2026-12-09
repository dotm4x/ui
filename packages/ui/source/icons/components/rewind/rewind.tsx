import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rewind/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 6l-8 6 8 6z' }],
  ['path', { d: 'M11 6l-8 6 8 6z' }],
]

/**
 * Goes back fast.
 */
export const Rewind = createAnimatedIcon({ name: 'Rewind', iconNode, ...ownMotion })

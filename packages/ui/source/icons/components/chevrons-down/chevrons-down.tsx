import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 5l6 6 6 -6' }],
  ['path', { d: 'M6 13l6 6 6 -6' }],
]

/**
 * Goes far down.
 */
export const ChevronsDown = createAnimatedIcon({ name: 'ChevronsDown', iconNode, ...ownMotion })

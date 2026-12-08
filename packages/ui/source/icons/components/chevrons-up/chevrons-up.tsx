import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 11l6 -6 6 6' }],
  ['path', { d: 'M6 19l6 -6 6 6' }],
]

/**
 * Goes far up.
 */
export const ChevronsUp = createAnimatedIcon({ name: 'ChevronsUp', iconNode, ...ownMotion })

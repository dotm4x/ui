import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/chevrons-up-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 9l6 -6 6 6' }],
  ['path', { d: 'M6 15l6 6 6 -6' }],
]

/**
 * Opens in both directions.
 */
export const ChevronsUpDown = createAnimatedIcon({ name: 'ChevronsUpDown', iconNode, ...ownMotion })

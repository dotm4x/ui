import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mushroom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 12a8 7 0 0 1 16 0z' }],
  ['path', { d: 'M10 12v6a2 2 0 0 0 4 0v-6' }],
  ['path', { d: 'M8 9h.01M15 8h.01' }],
]

/**
 * A mushroom.
 */
export const Mushroom = createAnimatedIcon({ name: 'Mushroom', iconNode, ...ownMotion })

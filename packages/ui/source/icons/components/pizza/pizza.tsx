import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pizza/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21L3.5 7c5-4 12-4 17 0z' }],
  ['path', { d: 'M5.5 10c4-3 9-3 13 0' }],
  ['path', { d: 'M10 11.5h.01' }],
  ['path', { d: 'M13.5 14h.01' }],
]

/**
 * A pizza slice.
 */
export const Pizza = createAnimatedIcon({ name: 'Pizza', iconNode, ...ownMotion })

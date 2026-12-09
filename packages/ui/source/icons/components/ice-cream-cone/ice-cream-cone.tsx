import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ice-cream-cone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 12l4 10 4-10' }],
  ['path', { d: 'M7 12a5 5 0 1 1 10 0z' }],
]

/**
 * An ice cream.
 */
export const IceCreamCone = createAnimatedIcon({ name: 'IceCreamCone', iconNode, ...ownMotion })

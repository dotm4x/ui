import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/ice-cream-cone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 12l4 10 4-10' }],
  ['path', { d: 'M7 12a5 5 0 1 1 10 0z' }],
  ['path', { d: 'M10 8a2.5 2.5 0 0 1 2-2' }],
]

/**
 * An ice cream.
 */
export const IceCreamCone = createAnimatedIcon({ name: 'IceCreamCone', iconNode, ...ownMotion })

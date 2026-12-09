import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/paintbrush/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 3h4v8h3a1 1 0 0 1 1 1v3H6v-3a1 1 0 0 1 1-1h3z' }],
  ['path', { d: 'M7 15v6h10v-6' }],
  ['path', { d: 'M12 15v3' }],
]

/**
 * A brush.
 */
export const Paintbrush = createAnimatedIcon({ name: 'Paintbrush', iconNode, ...ownMotion })

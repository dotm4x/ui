import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/warehouse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 21V9l9-6 9 6v12' }],
  ['path', { d: 'M7 21v-8h10v8' }],
  ['path', { d: 'M7 17h10' }],
]

/**
 * A warehouse.
 */
export const Warehouse = createAnimatedIcon({ name: 'Warehouse', iconNode, ...ownMotion })

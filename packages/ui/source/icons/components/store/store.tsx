import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/store/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 4h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z' }],
  ['path', { d: 'M5 12v8h14v-8' }],
  ['path', { d: 'M10 20v-4h4v4' }],
]

/**
 * Represents a shop or a storefront.
 */
export const Store = createAnimatedIcon({ name: 'Store', iconNode, ...ownMotion })

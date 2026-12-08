import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hexagon-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z' }],
  ['path', { d: 'M9 12h6' }],
]

/**
 * Removes in a hexagon.
 */
export const HexagonMinus = createAnimatedIcon({ name: 'HexagonMinus', iconNode, ...ownMotion })

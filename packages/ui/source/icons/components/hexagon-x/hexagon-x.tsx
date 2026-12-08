import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hexagon-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9z' }],
  ['path', { d: 'M9 9l6 6' }],
  ['path', { d: 'M15 9l-6 6' }],
]

/**
 * Closes in a hexagon.
 */
export const HexagonX = createAnimatedIcon({ name: 'HexagonX', iconNode, ...ownMotion })

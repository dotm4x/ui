import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/receipt/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h14v18l-2.5-1.5-2 1.5-2.5-1.5-2.5 1.5-2-1.5L5 21z' }],
  ['path', { d: 'M9 8h6' }],
  ['path', { d: 'M9 12h6' }],
]

/**
 * A receipt.
 */
export const Receipt = createAnimatedIcon({ name: 'Receipt', iconNode, ...ownMotion })

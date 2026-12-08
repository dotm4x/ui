import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cup-soda/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 8h12l-1.5 12a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1z' }],
  ['path', { d: 'M5 8h14' }],
  ['path', { d: 'M12 8l1-5h3' }],
  ['path', { d: 'M7 14h10' }],
]

/**
 * A cold drink.
 */
export const CupSoda = createAnimatedIcon({ name: 'CupSoda', iconNode, ...ownMotion })

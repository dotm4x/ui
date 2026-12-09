import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dice/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z' }],
  ['path', { d: 'M8 8h.01' }],
  ['path', { d: 'M16 8h.01' }],
  ['path', { d: 'M12 12h.01' }],
  ['path', { d: 'M8 16h.01' }],
  ['path', { d: 'M16 16h.01' }],
]

/**
 * Picks something at random.
 */
export const Dice = createAnimatedIcon({ name: 'Dice', iconNode, ...ownMotion })

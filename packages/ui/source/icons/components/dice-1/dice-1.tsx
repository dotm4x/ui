import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dice-1/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 3 }],
  ['path', { d: 'M12 12h.01' }],
]

/**
 * A die showing 1.
 */
export const Dice1 = createAnimatedIcon({ name: 'Dice1', iconNode, ...ownMotion })

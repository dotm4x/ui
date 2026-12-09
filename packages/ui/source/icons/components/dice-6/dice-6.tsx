import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dice-6/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 3 }],
  ['path', { d: 'M8 8h.01' }],
  ['path', { d: 'M16 8h.01' }],
  ['path', { d: 'M8 12h.01' }],
  ['path', { d: 'M16 12h.01' }],
  ['path', { d: 'M8 16h.01' }],
  ['path', { d: 'M16 16h.01' }],
]

/**
 * A die showing 6.
 */
export const Dice6 = createAnimatedIcon({ name: 'Dice6', iconNode, ...ownMotion })

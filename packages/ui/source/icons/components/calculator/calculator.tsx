import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/calculator/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 3, width: 14, height: 18, rx: 2 }],
  ['path', { d: 'M9 7h6' }],
  ['path', { d: 'M9 12h.01M12 12h.01M15 12h.01' }],
  ['path', { d: 'M9 16.5h.01M12 16.5h.01M15 16.5h.01' }],
]

/**
 * A calculator.
 */
export const Calculator = createAnimatedIcon({ name: 'Calculator', iconNode, ...ownMotion })

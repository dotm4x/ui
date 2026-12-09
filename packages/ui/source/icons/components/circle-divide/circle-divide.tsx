import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/circle-divide/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M8 12h8' }],
  ['path', { d: 'M12 8h.01' }],
  ['path', { d: 'M12 16h.01' }],
]

/**
 * A divide circle.
 */
export const CircleDivide = createAnimatedIcon({ name: 'CircleDivide', iconNode, ...ownMotion })

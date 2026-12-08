import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scale/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 4v16' }],
  ['path', { d: 'M8 20h8' }],
  ['path', { d: 'M5 7h14' }],
  ['path', { d: 'M5 7l-3 7a3 3 0 0 0 6 0z' }],
  ['path', { d: 'M19 7l-3 7a3 3 0 0 0 6 0z' }],
]

/**
 * Scales.
 */
export const Scale = createAnimatedIcon({ name: 'Scale', iconNode, ...ownMotion })

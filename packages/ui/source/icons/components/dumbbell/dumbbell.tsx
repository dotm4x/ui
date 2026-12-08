import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dumbbell/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 7v10' }],
  ['path', { d: 'M3 9.5v5' }],
  ['path', { d: 'M18 7v10' }],
  ['path', { d: 'M21 9.5v5' }],
  ['path', { d: 'M6 12h12' }],
]

/**
 * A weight.
 */
export const Dumbbell = createAnimatedIcon({ name: 'Dumbbell', iconNode, ...ownMotion })

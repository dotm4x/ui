import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/waves/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 7c3-3 6 3 9 0s6 3 9 0' }],
  ['path', { d: 'M3 12c3-3 6 3 9 0s6 3 9 0' }],
  ['path', { d: 'M3 17c3-3 6 3 9 0s6 3 9 0' }],
]

/**
 * Water.
 */
export const Waves = createAnimatedIcon({ name: 'Waves', iconNode, ...ownMotion })

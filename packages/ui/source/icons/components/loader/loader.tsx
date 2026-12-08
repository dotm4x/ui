import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/loader/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M16 12L21 12' }],
  ['path', { d: 'M14.83 14.83L18.36 18.36' }],
  ['path', { d: 'M12 16L12 21' }],
  ['path', { d: 'M9.17 14.83L5.64 18.36' }],
  ['path', { d: 'M8 12L3 12' }],
  ['path', { d: 'M9.17 9.17L5.64 5.64' }],
  ['path', { d: 'M12 8L12 3' }],
  ['path', { d: 'M14.83 9.17L18.36 5.64' }],
]

/**
 * Loading.
 */
export const Loader = createAnimatedIcon({ name: 'Loader', iconNode, ...ownMotion })

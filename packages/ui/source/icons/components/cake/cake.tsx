import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cake/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 21v-8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8' }],
  ['path', { d: 'M3 21h18' }],
  ['path', { d: 'M4 15c2 2 4 2 5.5 0 1.5 2 3.5 2 5 0 1.5 2 3.5 2 5.5 0' }],
  ['path', { d: 'M12 11V7' }],
  ['path', { d: 'M12 3.5h.01' }],
]

/**
 * A cake.
 */
export const Cake = createAnimatedIcon({ name: 'Cake', iconNode, ...ownMotion })

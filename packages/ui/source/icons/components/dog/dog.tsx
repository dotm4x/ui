import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/dog/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 6C9 4 15 4 17 6l1 7c0 5-3 8-6 8s-6-3-6-8z' }],
  ['path', { d: 'M7 6L3 8l1 7 2-1' }],
  ['path', { d: 'M17 6l4 2-1 7-2-1' }],
  ['path', { d: 'M9.5 11h.01M14.5 11h.01' }],
  ['path', { d: 'M11 15.5h2' }],
]

/**
 * A dog.
 */
export const Dog = createAnimatedIcon({ name: 'Dog', iconNode, ...ownMotion })

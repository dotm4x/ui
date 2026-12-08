import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hourglass/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6 3h12' }],
  ['path', { d: 'M6 21h12' }],
  ['path', { d: 'M7 3v3c0 3 5 4 5 6s-5 3-5 6v3' }],
  ['path', { d: 'M17 3v3c0 3-5 4-5 6s5 3 5 6v3' }],
]

/**
 * Waiting.
 */
export const Hourglass = createAnimatedIcon({ name: 'Hourglass', iconNode, ...ownMotion })

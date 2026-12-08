import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/scissors/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 6, cy: 6, r: 3 }],
  ['circle', { cx: 6, cy: 18, r: 3 }],
  ['path', { d: 'M8.2 8.2L20 18' }],
  ['path', { d: 'M8.2 15.8L20 6' }],
]

/**
 * Cuts.
 */
export const Scissors = createAnimatedIcon({ name: 'Scissors', iconNode, ...ownMotion })

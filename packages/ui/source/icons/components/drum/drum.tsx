import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/drum/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 10c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z' }],
  ['path', { d: 'M4 10v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7' }],
  ['path', { d: 'M6 2l3.5 2.5M18 2l-3.5 2.5' }],
]

/**
 * A drum.
 */
export const Drum = createAnimatedIcon({ name: 'Drum', iconNode, ...ownMotion })

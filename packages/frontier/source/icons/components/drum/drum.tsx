import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/drum/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z' }],
  ['path', { d: 'M4 9v7c0 1.7 3.6 3 8 3s8-1.3 8-3V9' }],
  ['path', { d: 'M8 3l3 4M16 3l-3 4' }],
]

/**
 * A drum.
 */
export const Drum = createAnimatedIcon({ name: 'Drum', iconNode, ...ownMotion })

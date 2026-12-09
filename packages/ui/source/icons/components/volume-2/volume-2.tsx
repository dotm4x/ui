import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/volume-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 5L6 9H3v6h3l5 4z' }],
  ['path', { d: 'M15 9a4 4 0 0 1 0 6' }],
  ['path', { d: 'M18 6a8 8 0 0 1 0 12' }],
]

/**
 * Loud.
 */
export const Volume2 = createAnimatedIcon({ name: 'Volume2', iconNode, ...ownMotion })

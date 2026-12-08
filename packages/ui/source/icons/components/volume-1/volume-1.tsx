import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/volume-1/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 9h4l5-4v14l-5-4H4z' }],
  ['path', { d: 'M17 9a4.5 4.5 0 0 1 0 6' }],
]

/**
 * Low volume.
 */
export const Volume1 = createAnimatedIcon({ name: 'Volume1', iconNode, ...ownMotion })

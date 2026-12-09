import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cast/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5' }],
  ['path', { d: 'M3 13a6 6 0 0 1 6 6' }],
  ['path', { d: 'M3 17a2 2 0 0 1 2 2' }],
]

/**
 * Plays on another device.
 */
export const Cast = createAnimatedIcon({ name: 'Cast', iconNode, ...ownMotion })

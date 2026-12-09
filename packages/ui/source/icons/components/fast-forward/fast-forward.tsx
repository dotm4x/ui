import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fast-forward/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 6l8 6-8 6z' }],
  ['path', { d: 'M13 6l8 6-8 6z' }],
]

/**
 * Plays faster.
 */
export const FastForward = createAnimatedIcon({ name: 'FastForward', iconNode, ...ownMotion })

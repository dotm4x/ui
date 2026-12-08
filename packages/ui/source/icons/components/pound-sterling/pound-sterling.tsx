import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pound-sterling/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M18 7c0-3-2-4-4.5-4S9 4.5 9 7v4' }],
  ['path', { d: 'M6 14h8' }],
  ['path', { d: 'M9 11v6c0 2-1.5 3-3 3h12' }],
]

/**
 * Pounds.
 */
export const PoundSterling = createAnimatedIcon({ name: 'PoundSterling', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/maximize/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 4H5a1 1 0 0 0-1 1v4' }],
  ['path', { d: 'M15 4h4a1 1 0 0 1 1 1v4' }],
  ['path', { d: 'M20 15v4a1 1 0 0 1-1 1h-4' }],
  ['path', { d: 'M4 15v4a1 1 0 0 0 1 1h4' }],
]

/**
 * Enters full screen.
 */
export const Maximize = createAnimatedIcon({ name: 'Maximize', iconNode, ...ownMotion })

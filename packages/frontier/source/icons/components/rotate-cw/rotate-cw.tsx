import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/rotate-cw/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M20 12a8 8 0 1 1-2.5-5.8' }],
  ['path', { d: 'M20 4v4.5h-4.5' }],
]

/**
 * Goes forward a few seconds.
 */
export const RotateCw = createAnimatedIcon({ name: 'RotateCw', iconNode, ...ownMotion })

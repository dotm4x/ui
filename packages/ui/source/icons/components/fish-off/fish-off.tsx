import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/fish-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 12c2-4 5-6 8-6s6 3 7 6c-1 3-4 6-7 6s-6-2-8-6z' }],
  ['path', { d: 'M7 12L2 7v10z' }],
  ['path', { d: 'M17 10h.01' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Fish is off.
 */
export const FishOff = createAnimatedIcon({ name: 'FishOff', iconNode, ...ownMotion })

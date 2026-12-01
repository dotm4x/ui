import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/align-center/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M4 6h16' }],
  ['path', { d: 'M7 12h10' }],
  ['path', { d: 'M5.500 18h13' }],
]

/**
 * Centers text.
 */
export const AlignCenter = createAnimatedIcon({ name: 'AlignCenter', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/volume-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 5L6 9H3v6h3l5 4z' }],
  ['path', { d: 'M16 9l5 6' }],
  ['path', { d: 'M21 9l-5 6' }],
]

/**
 * Muted.
 */
export const VolumeX = createAnimatedIcon({ name: 'VolumeX', iconNode, ...ownMotion })

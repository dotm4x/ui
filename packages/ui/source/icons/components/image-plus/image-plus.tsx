import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8' }],
  ['path', { d: 'M21 15l-5-5L5 21' }],
  ['path', { d: 'M18 3v6' }],
  ['path', { d: 'M15 6h6' }],
  ['circle', { cx: 8.5, cy: 8.5, r: 1.5 }],
]

/**
 * Adds a picture.
 */
export const ImagePlus = createAnimatedIcon({ name: 'ImagePlus', iconNode, ...ownMotion })

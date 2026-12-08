import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image-up/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8' }],
  ['path', { d: 'M21 15l-5-5L5 21' }],
  ['path', { d: 'M18 9L18 3' }],
  ['path', { d: 'M15.5 5.5l2.5 -2.5 2.5 2.5' }],
  ['circle', { cx: 8.5, cy: 8.5, r: 1.5 }],
]

/**
 * Sends a picture.
 */
export const ImageUp = createAnimatedIcon({ name: 'ImageUp', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image-down/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8' }],
  ['path', { d: 'M21 15l-5-5L5 21' }],
  ['path', { d: 'M18 3L18 9' }],
  ['path', { d: 'M15.5 6.5l2.5 2.5 2.5 -2.5' }],
  ['circle', { cx: 8.5, cy: 8.5, r: 1.5 }],
]

/**
 * Takes a picture.
 */
export const ImageDown = createAnimatedIcon({ name: 'ImageDown', iconNode, ...ownMotion })

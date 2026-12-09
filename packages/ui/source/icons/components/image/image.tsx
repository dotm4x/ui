import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/image/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['circle', { cx: 8.5, cy: 8.5, r: 1.5 }],
  ['path', { d: 'M21 15l-5-5L5 21' }],
]

/**
 * A picture.
 */
export const Image = createAnimatedIcon({ name: 'Image', iconNode, ...ownMotion })

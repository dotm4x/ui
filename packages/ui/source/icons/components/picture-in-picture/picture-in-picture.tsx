import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/picture-in-picture/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
  ['rect', { x: 12, y: 12, width: 6, height: 4, rx: 1 }],
]

/**
 * Floats a video in a small window.
 */
export const PictureInPicture = createAnimatedIcon({
  name: 'PictureInPicture',
  iconNode,
  ...ownMotion,
})

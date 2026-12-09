import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/video/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 14, height: 12, rx: 2 }],
  ['path', { d: 'M16 10.5l6-3.5v10l-6-3.5' }],
]

/**
 * A video camera.
 */
export const Video = createAnimatedIcon({ name: 'Video', iconNode, ...ownMotion })

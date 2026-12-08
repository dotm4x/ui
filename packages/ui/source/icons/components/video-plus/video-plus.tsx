import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/video-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 2, y: 6, width: 14, height: 12, rx: 2 }],
  ['path', { d: 'M16 10l6-3v10l-6-3' }],
  ['path', { d: 'M9 9.5v5.0' }],
  ['path', { d: 'M6.5 12h5.0' }],
]

/**
 * Adds a video.
 */
export const VideoPlus = createAnimatedIcon({ name: 'VideoPlus', iconNode, ...ownMotion })

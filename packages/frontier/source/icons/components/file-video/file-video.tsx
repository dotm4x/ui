import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/file-video/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z' }],
  ['path', { d: 'M14 3v5h5' }],
  ['path', { d: 'm10 12 4 2.5-4 2.5z' }],
]

/**
 * Represents a video file.
 */
export const FileVideo = createAnimatedIcon({ name: 'FileVideo', iconNode, ...ownMotion })

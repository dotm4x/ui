import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/camera-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  [
    'path',
    { d: 'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z' },
  ],
  ['path', { d: 'M4 4l16 16' }],
  ['circle', { cx: 12, cy: 13, r: 3.5 }],
]

/**
 * Photos off.
 */
export const CameraOff = createAnimatedIcon({ name: 'CameraOff', iconNode, ...ownMotion })

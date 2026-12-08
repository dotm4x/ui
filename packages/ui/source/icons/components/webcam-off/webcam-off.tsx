import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/webcam-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 10, r: 7 }],
  ['circle', { cx: 12, cy: 10, r: 2.5 }],
  ['path', { d: 'M7 21h10' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Webcam is off.
 */
export const WebcamOff = createAnimatedIcon({ name: 'WebcamOff', iconNode, ...ownMotion })

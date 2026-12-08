import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/mic-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 9, y: 3, width: 6, height: 11, rx: 3 }],
  ['path', { d: 'M5 11a7 7 0 0 0 14 0' }],
  ['path', { d: 'M12 18v3' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Microphone off.
 */
export const MicOff = createAnimatedIcon({ name: 'MicOff', iconNode, ...ownMotion })

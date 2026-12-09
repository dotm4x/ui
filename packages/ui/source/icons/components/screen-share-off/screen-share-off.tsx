import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/screen-share-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3' }],
  ['path', { d: 'M8 21h8' }],
  ['path', { d: 'M12 17v4' }],
  ['path', { d: 'M17 8l5-5' }],
  ['path', { d: 'M17 3h5v5' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Screen share is off.
 */
export const ScreenShareOff = createAnimatedIcon({ name: 'ScreenShareOff', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/save-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z' }],
  ['path', { d: 'M7 3v5h8V3' }],
  ['path', { d: 'M7 21v-7h10v7' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Save is off.
 */
export const SaveOff = createAnimatedIcon({ name: 'SaveOff', iconNode, ...ownMotion })

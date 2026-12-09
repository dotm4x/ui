import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flag-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 21V4' }],
  ['path', { d: 'M5 4h13l-3 4.5 3 4.5H5' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Flag is off.
 */
export const FlagOff = createAnimatedIcon({ name: 'FlagOff', iconNode, ...ownMotion })

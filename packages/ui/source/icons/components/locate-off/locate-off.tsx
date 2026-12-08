import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/locate-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 7 }],
  ['circle', { cx: 12, cy: 12, r: 2 }],
  ['path', { d: 'M12 2v3' }],
  ['path', { d: 'M12 19v3' }],
  ['path', { d: 'M2 12h3' }],
  ['path', { d: 'M19 12h3' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Locate is off.
 */
export const LocateOff = createAnimatedIcon({ name: 'LocateOff', iconNode, ...ownMotion })

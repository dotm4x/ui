import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wifi-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 9a15 15 0 0 1 20 0' }],
  ['path', { d: 'M5.5 12.5a10 10 0 0 1 13 0' }],
  ['path', { d: 'M9 16a5 5 0 0 1 6 0' }],
  ['path', { d: 'M12 20h.01' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * No connection.
 */
export const WifiOff = createAnimatedIcon({ name: 'WifiOff', iconNode, ...ownMotion })

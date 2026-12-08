import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bluetooth-off/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M6.5 7.5l11 9L12 21V3l5.500 4.500-11 9' }],
  ['path', { d: 'M4 4l16 16' }],
]

/**
 * Bluetooth off.
 */
export const BluetoothOff = createAnimatedIcon({ name: 'BluetoothOff', iconNode, ...ownMotion })

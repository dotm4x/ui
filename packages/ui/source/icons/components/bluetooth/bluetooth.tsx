import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bluetooth/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [['path', { d: 'M6.5 7.5l11 9L12 21V3l5.500 4.500-11 9' }]]

/**
 * Bluetooth.
 */
export const Bluetooth = createAnimatedIcon({ name: 'Bluetooth', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/wifi-low/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 16a5 5 0 0 1 6 0' }],
  ['path', { d: 'M12 20h.01' }],
]

/**
 * A weak connection.
 */
export const WifiLow = createAnimatedIcon({ name: 'WifiLow', iconNode, ...ownMotion })

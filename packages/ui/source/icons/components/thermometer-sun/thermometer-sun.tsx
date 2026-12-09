import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/thermometer-sun/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 9a4 4 0 0 0-2 7.5' }],
  ['path', { d: 'M20 4v11a3 3 0 1 1-4 0V4a2 2 0 0 1 4 0z' }],
  ['path', { d: 'M12 3v2M4.9 5.9l1.4 1.4M2 12h2M4.9 18.1l1.4-1.4' }],
]

/**
 * Heat.
 */
export const ThermometerSun = createAnimatedIcon({ name: 'ThermometerSun', iconNode, ...ownMotion })

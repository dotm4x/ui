import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/thermometer/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z' }],
  ['path', { d: 'M12 9v8' }],
]

/**
 * Temperature.
 */
export const Thermometer = createAnimatedIcon({ name: 'Thermometer', iconNode, ...ownMotion })

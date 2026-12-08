import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cloud-rain/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 15a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1-.5 7z' }],
  ['path', { d: 'M8 18l-1 3' }],
  ['path', { d: 'M12.5 18l-1 3' }],
  ['path', { d: 'M17 18l-1 3' }],
]

/**
 * Rain.
 */
export const CloudRain = createAnimatedIcon({ name: 'CloudRain', iconNode, ...ownMotion })

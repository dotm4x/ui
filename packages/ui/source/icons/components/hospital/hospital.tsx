import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/hospital/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 4, width: 14, height: 17, rx: 1 }],
  ['path', { d: 'M10 21v-4h4v4' }],
  ['path', { d: 'M12 7v6' }],
  ['path', { d: 'M9 10h6' }],
]

/**
 * A hospital.
 */
export const Hospital = createAnimatedIcon({ name: 'Hospital', iconNode, ...ownMotion })

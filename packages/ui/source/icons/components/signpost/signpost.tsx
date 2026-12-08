import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/signpost/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 5h12l3 3-3 3H5z' }],
  ['path', { d: 'M12 3v2' }],
  ['path', { d: 'M12 11v10' }],
  ['path', { d: 'M9 21h6' }],
]

/**
 * Directions.
 */
export const Signpost = createAnimatedIcon({ name: 'Signpost', iconNode, ...ownMotion })

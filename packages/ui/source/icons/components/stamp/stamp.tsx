import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/stamp/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3a3 3 0 0 0-1.5 5.6L9 14h6l-1.5-5.4A3 3 0 0 0 12 3z' }],
  ['path', { d: 'M5 21h14' }],
  ['rect', { x: 5, y: 14, width: 14, height: 4, rx: 1 }],
]

/**
 * A stamp.
 */
export const Stamp = createAnimatedIcon({ name: 'Stamp', iconNode, ...ownMotion })

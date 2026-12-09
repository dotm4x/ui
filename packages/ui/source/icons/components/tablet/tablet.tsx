import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/tablet/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 4, y: 2, width: 16, height: 20, rx: 2 }],
  ['path', { d: 'M12 18h.01' }],
]

/**
 * A tablet.
 */
export const Tablet = createAnimatedIcon({ name: 'Tablet', iconNode, ...ownMotion })

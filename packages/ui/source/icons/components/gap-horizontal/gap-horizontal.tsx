import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/gap-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 5, height: 18, rx: 1 }],
  ['rect', { x: 16, y: 3, width: 5, height: 18, rx: 1 }],
  ['path', { d: 'M12 8v8' }],
]

/**
 * Horizontal gap.
 */
export const GapHorizontal = createAnimatedIcon({ name: 'GapHorizontal', iconNode, ...ownMotion })

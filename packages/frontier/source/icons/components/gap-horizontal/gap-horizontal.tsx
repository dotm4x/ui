import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/gap-horizontal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 5, height: 18, rx: 1 }],
  ['rect', { x: 16, y: 3, width: 5, height: 18, rx: 1 }],
  ['path', { d: 'M10.5 12h3' }],
  ['path', { d: 'M11.5 10.5l-1.5 1.5 1.5 1.5' }],
  ['path', { d: 'M12.5 10.5l1.5 1.5-1.5 1.5' }],
]

/**
 * Horizontal gap.
 */
export const GapHorizontal = createAnimatedIcon({ name: 'GapHorizontal', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/gap-vertical/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 5, rx: 1 }],
  ['rect', { x: 3, y: 16, width: 18, height: 5, rx: 1 }],
  ['path', { d: 'M12 10.5v3' }],
  ['path', { d: 'M10.5 11.5l1.5-1.5 1.5 1.5' }],
  ['path', { d: 'M10.5 12.5l1.5 1.5 1.5-1.5' }],
]

/**
 * Vertical gap.
 */
export const GapVertical = createAnimatedIcon({ name: 'GapVertical', iconNode, ...ownMotion })

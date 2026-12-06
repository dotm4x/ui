import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/margin/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 8, y: 8, width: 8, height: 8, rx: 1 }],
  ['path', { d: 'M3 4v16' }],
  ['path', { d: 'M3 12h5' }],
  ['path', { d: 'M21 4v16' }],
  ['path', { d: 'M16 12h5' }],
  ['path', { d: 'M4 3h16' }],
  ['path', { d: 'M12 3v5' }],
  ['path', { d: 'M4 21h16' }],
  ['path', { d: 'M12 16v5' }],
]

/**
 * Outer space of a box.
 */
export const Margin = createAnimatedIcon({ name: 'Margin', iconNode, ...ownMotion })

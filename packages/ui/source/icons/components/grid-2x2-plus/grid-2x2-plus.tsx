import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-2x2-plus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M16.5 14.5v4' }],
  ['path', { d: 'M14.5 16.5h4' }],
]

/**
 * A grid with a change.
 */
export const Grid2x2Plus = createAnimatedIcon({ name: 'Grid2x2Plus', iconNode, ...ownMotion })

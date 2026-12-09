import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/grid-2x2-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M13.7 16.5l1.75 1.75 3.5 -3.5' }],
]

/**
 * A grid with a change.
 */
export const Grid2x2Check = createAnimatedIcon({ name: 'Grid2x2Check', iconNode, ...ownMotion })

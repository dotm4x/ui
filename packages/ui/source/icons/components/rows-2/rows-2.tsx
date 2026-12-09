import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rows-2/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 12h18' }],
]

/**
 * Two rows.
 */
export const Rows2 = createAnimatedIcon({ name: 'Rows2', iconNode, ...ownMotion })

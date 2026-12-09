import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rows-3/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 9h18' }],
  ['path', { d: 'M3 15h18' }],
]

/**
 * Three rows.
 */
export const Rows3 = createAnimatedIcon({ name: 'Rows3', iconNode, ...ownMotion })

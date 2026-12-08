import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rows-4/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M3 7.5h18' }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M3 16.5h18' }],
]

/**
 * Four rows.
 */
export const Rows4 = createAnimatedIcon({ name: 'Rows4', iconNode, ...ownMotion })

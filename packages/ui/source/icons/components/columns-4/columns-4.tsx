import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/columns-4/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M7.5 3v18' }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M16.5 3v18' }],
]

/**
 * Four columns.
 */
export const Columns4 = createAnimatedIcon({ name: 'Columns4', iconNode, ...ownMotion })

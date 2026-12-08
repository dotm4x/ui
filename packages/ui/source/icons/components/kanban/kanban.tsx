import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/kanban/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 3, width: 18, height: 18, rx: 2 }],
  ['path', { d: 'M8 7v9' }],
  ['path', { d: 'M12 7v5' }],
  ['path', { d: 'M16 7v11' }],
]

/**
 * A board of columns.
 */
export const Kanban = createAnimatedIcon({ name: 'Kanban', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-todo/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 3, y: 4, width: 5, height: 5, rx: 1 }],
  ['path', { d: 'M4 17l1.5 1.5L8 15.5' }],
  ['path', { d: 'M12 6.5h9' }],
  ['path', { d: 'M12 17h9' }],
]

/**
 * Tasks to do.
 */
export const ListTodo = createAnimatedIcon({ name: 'ListTodo', iconNode, ...ownMotion })

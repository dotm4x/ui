import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-list/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['path', { d: 'M9 12h.01' }],
  ['path', { d: 'M12 12h3' }],
  ['path', { d: 'M9 16h.01' }],
  ['path', { d: 'M12 16h3' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Represents a list of orders, tasks, or records.
 */
export const ClipboardList = createAnimatedIcon({ name: 'ClipboardList', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['path', { d: 'M8.5 14l2.5 2.5 5 -5' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Copied or done.
 */
export const ClipboardCheck = createAnimatedIcon({ name: 'ClipboardCheck', iconNode, ...ownMotion })

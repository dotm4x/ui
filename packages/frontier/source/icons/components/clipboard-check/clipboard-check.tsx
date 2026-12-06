import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 5, width: 14, height: 16, rx: 2 }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
  ['path', { d: 'M8.5 14l2.5 2.5 5 -5' }],
]

/**
 * Copied or done.
 */
export const ClipboardCheck = createAnimatedIcon({ name: 'ClipboardCheck', iconNode, ...ownMotion })

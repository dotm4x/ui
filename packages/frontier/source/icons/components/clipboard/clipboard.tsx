import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 5, width: 14, height: 16, rx: 2 }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * A clipboard.
 */
export const Clipboard = createAnimatedIcon({ name: 'Clipboard', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['path', { d: 'M9.5 11.5l5.0 5.0' }],
  ['path', { d: 'M14.5 11.5l-5.0 5.0' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Clears the clipboard.
 */
export const ClipboardX = createAnimatedIcon({ name: 'ClipboardX', iconNode, ...ownMotion })

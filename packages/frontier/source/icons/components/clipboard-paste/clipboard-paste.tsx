import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-paste/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3' }],
  ['path', { d: 'M15 5h3a1 1 0 0 1 1 1v4' }],
  ['path', { d: 'M21 13.5L12 13.5' }],
  ['path', { d: 'M15 10.5l-3 3 3 3' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
]

/**
 * Pastes.
 */
export const ClipboardPaste = createAnimatedIcon({ name: 'ClipboardPaste', iconNode, ...ownMotion })

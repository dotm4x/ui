import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/clipboard-clock/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2' }],
  ['path', { d: 'M12 13v1.5l1 1' }],
  ['rect', { x: 9, y: 3, width: 6, height: 4, rx: 1 }],
  ['circle', { cx: 12, cy: 14.5, r: 3.5 }],
]

/**
 * A timed list.
 */
export const ClipboardClock = createAnimatedIcon({ name: 'ClipboardClock', iconNode, ...ownMotion })

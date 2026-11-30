import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['rect', { x: 6, y: 5, width: 4, height: 14, rx: 1 }],
  ['rect', { x: 14, y: 5, width: 4, height: 14, rx: 1 }],
]

/**
 * Pauses media.
 */
export const Pause = createIcon({ name: 'Pause', iconNode })

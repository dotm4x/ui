import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['rect', { x: 9, y: 3, width: 6, height: 11, rx: 3 }],
  ['path', { d: 'M5 11a7 7 0 0 0 14 0' }],
  ['path', { d: 'M12 18v3' }],
]

/**
 * Records sound.
 */
export const Mic = createIcon({ name: 'Mic', iconNode })

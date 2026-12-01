import { createIcon } from '../../create-icon.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [['rect', { x: 6, y: 6, width: 12, height: 12, rx: 2 }]]

/**
 * Stops recording or playback.
 */
export const Stop = createIcon({ name: 'Stop', iconNode })

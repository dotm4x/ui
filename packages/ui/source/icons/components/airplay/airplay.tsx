import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/airplay/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1' }],
  ['path', { d: 'M12 15l5 6H7z' }],
]

/**
 * Sends to a screen.
 */
export const Airplay = createAnimatedIcon({ name: 'Airplay', iconNode, ...ownMotion })

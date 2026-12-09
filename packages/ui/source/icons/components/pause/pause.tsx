import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/pause/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 5, width: 4, height: 14, rx: 1 }],
  ['rect', { x: 14, y: 5, width: 4, height: 14, rx: 1 }],
]

/**
 * Pauses media.
 */
export const Pause = createAnimatedIcon({ name: 'Pause', iconNode, ...ownMotion })

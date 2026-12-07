import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/captions/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }],
  ['path', { d: 'M10 10.500a2 2 0 1 0 0 3' }],
  ['path', { d: 'M17 10.500a2 2 0 1 0 0 3' }],
]

/**
 * Toggles captions.
 */
export const Captions = createAnimatedIcon({ name: 'Captions', iconNode, ...ownMotion })

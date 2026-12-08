import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/luggage/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 7, width: 14, height: 14, rx: 2 }],
  ['path', { d: 'M9 7V4h6v3' }],
  ['path', { d: 'M9 11v6M15 11v6' }],
]

/**
 * A suitcase.
 */
export const Luggage = createAnimatedIcon({ name: 'Luggage', iconNode, ...ownMotion })

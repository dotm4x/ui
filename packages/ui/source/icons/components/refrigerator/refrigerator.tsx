import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/refrigerator/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 5, y: 2, width: 14, height: 20, rx: 2 }],
  ['path', { d: 'M5 10h14' }],
  ['path', { d: 'M9 6v1.5M9 13v3' }],
]

/**
 * A fridge.
 */
export const Refrigerator = createAnimatedIcon({ name: 'Refrigerator', iconNode, ...ownMotion })

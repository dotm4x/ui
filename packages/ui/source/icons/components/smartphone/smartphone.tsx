import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/smartphone/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 2, width: 12, height: 20, rx: 2 }],
  ['path', { d: 'M12 18h.01' }],
]

/**
 * A phone.
 */
export const Smartphone = createAnimatedIcon({ name: 'Smartphone', iconNode, ...ownMotion })

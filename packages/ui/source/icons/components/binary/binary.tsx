import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/binary/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['rect', { x: 6, y: 4, width: 4, height: 6, rx: 2 }],
  ['rect', { x: 14, y: 14, width: 4, height: 6, rx: 2 }],
  ['path', { d: 'M15 5l1.5-1v6' }],
  ['path', { d: 'M7 15l1.5-1v6' }],
]

/**
 * Binary.
 */
export const Binary = createAnimatedIcon({ name: 'Binary', iconNode, ...ownMotion })

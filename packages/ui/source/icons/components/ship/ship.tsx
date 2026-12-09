import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ship/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 16l2 4h14l2-4z' }],
  ['path', { d: 'M12 3v6' }],
  ['path', { d: 'M10 12h.01M14 12h.01' }],
  ['rect', { x: 7, y: 9, width: 10, height: 7, rx: 1 }],
]

/**
 * A ship.
 */
export const Ship = createAnimatedIcon({ name: 'Ship', iconNode, ...ownMotion })

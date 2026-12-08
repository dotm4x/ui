import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flame/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 21a7 7 0 0 1-7-7c0-4 4-6 5-11 4 3 9 6 9 11a7 7 0 0 1-7 7z' }],
  ['path', { d: 'M12 21a3 3 0 0 1-3-3c0-2 2-3 3-5 1 2 3 3 3 5a3 3 0 0 1-3 3z' }],
]

/**
 * Fire.
 */
export const Flame = createAnimatedIcon({ name: 'Flame', iconNode, ...ownMotion })

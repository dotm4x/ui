import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bird/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 18c6 3 13 0 13-8a3.5 3.5 0 0 0-7 0c0 4-3 7-6 8z' }],
  ['path', { d: 'M17 8l4 1.5-4 1.5' }],
  ['path', { d: 'M13.5 9.5h.01' }],
  ['path', { d: 'M11 20v2M14 19v3' }],
]

/**
 * A bird.
 */
export const Bird = createAnimatedIcon({ name: 'Bird', iconNode, ...ownMotion })

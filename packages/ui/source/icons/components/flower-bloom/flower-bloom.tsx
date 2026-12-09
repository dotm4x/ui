import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/flower-bloom/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 9, r: 2 }],
  ['path', { d: 'M12 7a3 3 0 1 1 3-1 3 3 0 1 1 0 6 3 3 0 1 1-6 0 3 3 0 1 1 0-6 3 3 0 0 1 3 1z' }],
  ['path', { d: 'M12 15v6' }],
  ['path', { d: 'M12 19c1-2 3-3 5-3' }],
]

/**
 * A flower.
 */
export const FlowerBloom = createAnimatedIcon({ name: 'FlowerBloom', iconNode, ...ownMotion })

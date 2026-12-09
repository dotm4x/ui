import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/rocket/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3c3 2 5 6 5 10l-2 3H9l-2-3c0-4 2-8 5-10z' }],
  ['path', { d: 'M9 16l-3 4v-6' }],
  ['path', { d: 'M15 16l3 4v-6' }],
  ['path', { d: 'M12 18v3' }],
  ['circle', { cx: 12, cy: 10, r: 1.5 }],
]

/**
 * A launch.
 */
export const Rocket = createAnimatedIcon({ name: 'Rocket', iconNode, ...ownMotion })

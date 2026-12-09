import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/bolt/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 2.5l8 4.5v10l-8 4.5-8-4.5V7z' }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
]

/**
 * A bolt.
 */
export const Bolt = createAnimatedIcon({ name: 'Bolt', iconNode, ...ownMotion })

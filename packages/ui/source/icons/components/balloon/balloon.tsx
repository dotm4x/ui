import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/balloon/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3a6 7 0 0 1 6 7c0 4-3 7-6 7s-6-3-6-7a6 7 0 0 1 6-7z' }],
  ['path', { d: 'M12 17l-1.5 2h3z' }],
  ['path', { d: 'M12 19c-1 1.5 1 2.5 0 4' }],
]

/**
 * A balloon.
 */
export const Balloon = createAnimatedIcon({ name: 'Balloon', iconNode, ...ownMotion })

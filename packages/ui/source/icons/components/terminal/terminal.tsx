import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/terminal/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M4 17l6-5-6-5' }],
  ['path', { d: 'M12 19h8' }],
]

/**
 * A command line.
 */
export const Terminal = createAnimatedIcon({ name: 'Terminal', iconNode, ...ownMotion })

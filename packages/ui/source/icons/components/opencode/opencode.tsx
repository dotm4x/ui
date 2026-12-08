import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/opencode/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { fill: 'currentColor', stroke: 'none', d: 'M22 24H2V0h20zM17 4.8H7v14.4h10z' }],
]

/**
 * The opencode logo.
 */
export const Opencode = createAnimatedIcon({ name: 'Opencode', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/kazakh-tenge/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7.05 5.4L16.95 5.4M7.05 9.8L16.95 9.8M12 5.4L12 19.7' }],
]

/**
 * The kazakh tenge symbol.
 */
export const KazakhTenge = createAnimatedIcon({ name: 'KazakhTenge', iconNode, ...ownMotion })

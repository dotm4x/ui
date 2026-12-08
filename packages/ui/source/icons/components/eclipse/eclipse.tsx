import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eclipse/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 3a5 9 0 0 0 0 18' }],
]

/**
 * An eclipse.
 */
export const Eclipse = createAnimatedIcon({ name: 'Eclipse', iconNode, ...ownMotion })

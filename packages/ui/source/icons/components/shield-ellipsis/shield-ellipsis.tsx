import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-ellipsis/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z' }],
  ['path', { d: 'M8.5 12h.01M12 12h.01M15.5 12h.01' }],
]

/**
 * A shield in progress.
 */
export const ShieldEllipsis = createAnimatedIcon({ name: 'ShieldEllipsis', iconNode, ...ownMotion })

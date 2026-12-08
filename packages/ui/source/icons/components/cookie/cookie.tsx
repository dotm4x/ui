import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/cookie/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5z' }],
  ['path', { d: 'M8 10h.01M12 15h.01M8.5 15.5h.01M16 14h.01' }],
]

/**
 * A cookie.
 */
export const Cookie = createAnimatedIcon({ name: 'Cookie', iconNode, ...ownMotion })

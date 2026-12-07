import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/plus/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['path', { d: 'M12 5v14' }],
  ['path', { d: 'M5 12h14' }],
]

/**
 * Adds or creates something, as in a new item.
 */
export const Plus = createAnimatedIcon({ name: 'Plus', iconNode, ...ownMotion })

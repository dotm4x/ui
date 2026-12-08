import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-question/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z' }],
  ['path', { d: 'M10 9.5a2 2 0 1 1 2.8 1.8c-.5.2-.8.6-.8 1.2' }],
  ['path', { d: 'M12 15.5h.01' }],
]

/**
 * Unknown safety.
 */
export const ShieldQuestion = createAnimatedIcon({ name: 'ShieldQuestion', iconNode, ...ownMotion })

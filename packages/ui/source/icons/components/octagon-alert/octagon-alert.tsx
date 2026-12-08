import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/octagon-alert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8l5 5v8l-5 5H8l-5-5V8z' }],
  ['path', { d: 'M12 8v4.5' }],
  ['path', { d: 'M12 15.5h.01' }],
]

/**
 * Stop and look.
 */
export const OctagonAlert = createAnimatedIcon({ name: 'OctagonAlert', iconNode, ...ownMotion })

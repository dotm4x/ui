import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6z' }],
  ['path', { d: 'M9.5 9.0l5.0 5.0' }],
  ['path', { d: 'M14.5 9.0l-5.0 5.0' }],
]

/**
 * Protection failed.
 */
export const ShieldX = createAnimatedIcon({ name: 'ShieldX', iconNode, ...ownMotion })

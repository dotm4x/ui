import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-alert/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6z' }],
  ['path', { d: 'M12 7.5v4.5' }],
  ['path', { d: 'M12 15.0h.01' }],
]

/**
 * A security warning.
 */
export const ShieldAlert = createAnimatedIcon({ name: 'ShieldAlert', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/shield-user/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z' }],
  ['path', { d: 'M8.5 16a3.5 3.5 0 0 1 7 0' }],
  ['circle', { cx: 12, cy: 10, r: 2 }],
]

/**
 * A protected account.
 */
export const ShieldUser = createAnimatedIcon({ name: 'ShieldUser', iconNode, ...ownMotion })

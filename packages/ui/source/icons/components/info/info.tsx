import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/info/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 11v5' }],
  ['path', { d: 'M12 8h.01' }],
]

/**
 * Provides neutral information.
 */
export const Info = createAnimatedIcon({ name: 'Info', iconNode, ...ownMotion })

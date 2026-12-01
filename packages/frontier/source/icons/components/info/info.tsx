import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/info/animation.js'
import type { TIconNode } from '../../types.js'

const iconNode: TIconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M12 11v5' }],
  ['path', { d: 'M12 8h.01' }],
]

/**
 * Provides neutral information.
 */
export const Info = createAnimatedIcon({ name: 'Info', iconNode, ...ownMotion })

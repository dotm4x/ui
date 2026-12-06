import { createAnimatedIcon } from '../../create-animated-icon.js'
import { ownMotion } from '../../svg/basketball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M5.5 5.5c3 3 3 10 0 13' }],
  ['path', { d: 'M18.5 5.5c-3 3-3 10 0 13' }],
]

/**
 * A basketball.
 */
export const Basketball = createAnimatedIcon({ name: 'Basketball', iconNode, ...ownMotion })

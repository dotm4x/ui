import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/basketball/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['circle', { cx: 12, cy: 12, r: 9 }],
  ['path', { d: 'M3 12h18' }],
  ['path', { d: 'M12 3v18' }],
  ['path', { d: 'M5.636 5.636C9 9 9 15 5.636 18.364' }],
  ['path', { d: 'M18.364 5.636C15 9 15 15 18.364 18.364' }],
]

/**
 * A basketball.
 */
export const Basketball = createAnimatedIcon({ name: 'Basketball', iconNode, ...ownMotion })

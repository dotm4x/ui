import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-restart/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M21 6H3' }],
  ['path', { d: 'M7 12H3' }],
  ['path', { d: 'M7 18H3' }],
  ['path', { d: 'M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.5 1.5L11 13' }],
  ['path', { d: 'M11 10v3h3' }],
]

/**
 * Restarts a list.
 */
export const ListRestart = createAnimatedIcon({ name: 'ListRestart', iconNode, ...ownMotion })

import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/list-checks/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M11 7h9' }],
  ['path', { d: 'M11 17h9' }],
  ['path', { d: 'm3 7 2 2 3.500-4' }],
  ['path', { d: 'm3 17 2 2 3.500-4' }],
]

/**
 * A checklist.
 */
export const ListChecks = createAnimatedIcon({ name: 'ListChecks', iconNode, ...ownMotion })

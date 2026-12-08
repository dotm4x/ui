import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eye/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 12c2-4 5-6 9-6s7 2 9 6c-2 4-5 6-9 6s-7-2-9-6z' }],
  ['circle', { cx: 12, cy: 12, r: 3 }],
]

/**
 * Shows hidden content.
 */
export const Eye = createAnimatedIcon({ name: 'Eye', iconNode, ...ownMotion })

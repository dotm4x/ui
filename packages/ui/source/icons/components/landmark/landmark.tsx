import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/landmark/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M3 9l9-6 9 6z' }],
  ['path', { d: 'M6 12v5M10 12v5M14 12v5M18 12v5' }],
  ['path', { d: 'M3 21h18' }],
]

/**
 * A bank.
 */
export const Landmark = createAnimatedIcon({ name: 'Landmark', iconNode, ...ownMotion })

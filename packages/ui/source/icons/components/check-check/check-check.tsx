import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/check-check/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 13l4 4L14 8' }],
  ['path', { d: 'M11 16l1 1 10-10' }],
]

/**
 * Done twice.
 */
export const CheckCheck = createAnimatedIcon({ name: 'CheckCheck', iconNode, ...ownMotion })

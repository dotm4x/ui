import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/eye-closed/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 11c3 4 7 6 10 6s7-2 10-6' }],
  ['path', { d: 'M5 16l-2 2M9 18l-1 2.5M15 18l1 2.5M19 16l2 2' }],
]

/**
 * A closed eye.
 */
export const EyeClosed = createAnimatedIcon({ name: 'EyeClosed', iconNode, ...ownMotion })

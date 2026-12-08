import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/graduation-cap/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M2 9l10-5 10 5-10 5z' }],
  ['path', { d: 'M6 11.5V17c3 3 9 3 12 0v-5.5' }],
  ['path', { d: 'M22 9v6' }],
]

/**
 * Graduation.
 */
export const GraduationCap = createAnimatedIcon({ name: 'GraduationCap', iconNode, ...ownMotion })

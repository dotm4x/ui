import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/ear/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a2.5 2.5 0 0 1-5 0' }],
  ['path', { d: 'M10 9a2 2 0 0 1 4 0' }],
]

/**
 * An ear.
 */
export const Ear = createAnimatedIcon({ name: 'Ear', iconNode, ...ownMotion })

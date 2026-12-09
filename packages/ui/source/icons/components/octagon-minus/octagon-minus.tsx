import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/octagon-minus/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8l5 5v8l-5 5H8l-5-5V8z' }],
  ['path', { d: 'M9 12h6' }],
]

/**
 * A blocked state.
 */
export const OctagonMinus = createAnimatedIcon({ name: 'OctagonMinus', iconNode, ...ownMotion })

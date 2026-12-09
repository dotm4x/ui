import { createAnimatedIcon } from '../../primitives/animated-icon/create-animated-icon.js'
import { ownMotion } from '../../svg/octagon-x/animation.js'
import type { IconNode } from '../../types.js'

const iconNode: IconNode = [
  ['path', { d: 'M8 3h8l5 5v8l-5 5H8l-5-5V8z' }],
  ['path', { d: 'M9 9l6 6' }],
  ['path', { d: 'M15 9l-6 6' }],
]

/**
 * A stopped state.
 */
export const OctagonX = createAnimatedIcon({ name: 'OctagonX', iconNode, ...ownMotion })
